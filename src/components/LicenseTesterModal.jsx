import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, Search, RefreshCw } from 'lucide-react';
import { simulateValidateLicense } from '../services/licenseService';

export default function LicenseTesterModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [testKey, setTestKey] = useState('');
  const [testProduct, setTestProduct] = useState('all');
  const [testFp, setTestFp] = useState('test-device-fp-99');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTest = async (e) => {
    e.preventDefault();
    if (!testKey.trim()) return;

    setIsLoading(true);
    setResult(null);

    try {
      const res = await simulateValidateLicense(testKey.trim().toUpperCase(), testProduct, testFp);
      setResult(res);
    } catch (err) {
      setResult({
        valid: false,
        code: 'ERROR',
        message: err.message
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl transition-all">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">লাইসেন্স যাচাই ও ভ্যালিডেশন সিমুলেটর</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">এক্সটেনশন কিভাবে লাইসেন্স চেক করবে তা এখানে টেস্ট করুন</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <form onSubmit={handleTest} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">যাচাইয়ের জন্য লাইসেন্স কী দিন</label>
              <input
                type="text"
                value={testKey}
                onChange={(e) => setTestKey(e.target.value.toUpperCase())}
                placeholder="যেমন: LS-XXXX-XXXX-XXXX"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs font-mono font-bold text-indigo-600 dark:text-indigo-300 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">কোন এক্সটেনশনে টেস্ট করবেন?</label>
                <select
                  value={testProduct}
                  onChange={(e) => setTestProduct(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="all">যে কোনো এক্সটেনশন বা সফটওয়্যার</option>
                  <option value="leads_sniper_pro">Google Maps (Leads Sniper)</option>
                  <option value="yellowpages_scraper">Yellowpages Scraper</option>
                  <option value="google_search_scraper">Google Search Scraper</option>
                  <option value="domain_email_extractor">Domain Email Extractor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">সিমুলেটেড ডিভাইস আইডি</label>
                <input
                  type="text"
                  value={testFp}
                  onChange={(e) => setTestFp(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-600 dark:text-slate-400 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-4 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 text-xs transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>এখনই যাচাই করুন (Test License)</span>
                </>
              )}
            </button>
          </form>

          {/* Result Box */}
          {result && (
            <div
              className={`p-4 rounded-xl border ${
                result.valid
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/60 text-rose-800 dark:text-rose-200'
              } space-y-2 text-xs`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {result.valid ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <span>ভ্যালিডেশন সফল! এক্সটেনশন আনলক হবে।</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                    <span>ভ্যালিডেশন ব্যর্থ! এক্সটেনশন ব্লক থাকবে।</span>
                  </>
                )}
              </div>

              <p className="text-xs opacity-90">{result.message}</p>

              {result.license && (
                <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800/60 space-y-1 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                  <div>স্ট্যাটাস: <strong className="text-slate-900 dark:text-white">{result.license.status}</strong></div>
                  <div>প্রোডাক্ট: <strong className="text-slate-900 dark:text-white">{result.license.product}</strong></div>
                  <div>মেয়াদ: <strong className="text-slate-900 dark:text-white">{result.license.expiresAt || 'Lifetime'}</strong></div>
                  <div>ডিভাইস: <strong className="text-slate-900 dark:text-white">{result.license.activatedDevices?.length || 0} / {result.license.maxDevices}</strong></div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-white bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-xl transition-all"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
}
