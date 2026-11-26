import React, { useState } from 'react';
import { X, Layers, Download, Check, Folder, Smartphone } from 'lucide-react';
import { bulkGenerateLicenses } from '../services/licenseService';
import ProductSelect from './ProductSelect';

export default function BulkGenerateModal({
  isOpen,
  onClose,
  onBulkSuccess,
  folders = [],
  defaultFolderId = null
}) {
  if (!isOpen) return null;

  const [count, setCount] = useState(10);
  const [prefix, setPrefix] = useState('LS');
  const [product, setProduct] = useState('all');
  const [planType, setPlanType] = useState('1month');
  const [customDays, setCustomDays] = useState(30);
  const [deviceOption, setDeviceOption] = useState('1');
  const [customDevices, setCustomDevices] = useState(5);
  const [folderId, setFolderId] = useState(defaultFolderId || '');
  const [notes, setNotes] = useState('Bulk Issued Batch');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedKeys, setGeneratedKeys] = useState([]);

  const calculateExpiry = () => {
    if (planType === 'lifetime') return null;
    const now = new Date();
    if (planType === 'yearly') now.setFullYear(now.getFullYear() + 1);
    else if (planType === '6months') now.setMonth(now.getMonth() + 6);
    else if (planType === '3months') now.setMonth(now.getMonth() + 3);
    else if (planType === '1month') now.setMonth(now.getMonth() + 1);
    else if (planType === 'trial') now.setDate(now.getDate() + 7);
    else if (planType === 'custom_days') now.setDate(now.getDate() + (Number(customDays) || 30));
    return now.toISOString();
  };

  const resolvedMaxDevices = deviceOption === 'custom'
    ? Math.max(1, Number(customDevices) || 1)
    : Number(deviceOption);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const expiresAt = calculateExpiry();
      const results = await bulkGenerateLicenses({
        count: Number(count),
        prefix,
        product,
        planType: planType === 'custom_days' ? 'custom' : planType,
        folderId: folderId || null,
        expiresAt,
        maxDevices: resolvedMaxDevices,
        notes
      });
      setGeneratedKeys(results.map(r => r.key));
      onBulkSuccess();
    } catch (err) {
      alert('বাল্ক জেনারেশনে ত্রুটি: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadTxt = () => {
    if (generatedKeys.length === 0) return;
    const content = `LEADS SNIPER PRO - BULK LICENSE KEYS\nGenerated: ${new Date().toLocaleString()}\nProduct: ${product}\nPlan: ${planType}\nDevices: ${resolvedMaxDevices}\nTotal Keys: ${generatedKeys.length}\n\n` + generatedKeys.join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `leads_sniper_batch_${generatedKeys.length}_keys.txt`;
    link.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl transition-all">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">বাল্ক লাইসেন্স কী জেনারেটর</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">এক ক্লিকে একসাথে শত শত লাইসেন্স তৈরি করুন</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {generatedKeys.length > 0 ? (
          <div className="p-6 space-y-4">
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-black flex items-center justify-center font-bold">
                ✓
              </div>
              <div>
                <h3 className="font-bold text-emerald-800 dark:text-emerald-200 text-sm">সফলভাবে তৈরি হয়েছে!</h3>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">{generatedKeys.length} টি লাইসেন্স কী Firebase-এ প্রস্তুত।</p>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 max-h-48 overflow-y-auto font-mono text-xs text-indigo-600 dark:text-[#C8F532] space-y-1">
              {generatedKeys.map((k, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{k}</span>
                  <span className="text-slate-400">#{idx + 1}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleDownloadTxt}
                className="px-4 py-2.5 bg-[#C8F532] hover:bg-[#bbf01f] text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-md transition-all"
              >
                <Download className="w-4 h-4" />
                <span>কী তালিকা ডাউনলোড (.TXT)</span>
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-white"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Folder Select */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                <Folder className="w-3.5 h-3.5 text-amber-500" />
                <span>ফোল্ডার নির্বাচন (Folder)</span>
              </label>
              <select
                value={folderId}
                onChange={(e) => setFolderId(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="">📂 কোনো নির্দিষ্ট ফোল্ডারে নেই (General / Unassigned)</option>
                {folders.map(f => (
                  <option key={f.id} value={f.id}>
                    📁 {f.name} {f.clientName ? `(${f.clientName})` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">কয়টি লাইসেন্স বানাবেন?</label>
                <select
                  value={count}
                  onChange={(e) => setCount(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="5">৫ টি কী (5 Keys)</option>
                  <option value="10">১০ টি কী (10 Keys)</option>
                  <option value="25">২৫ টি কী (25 Keys)</option>
                  <option value="50">৫০ টি কী (50 Keys)</option>
                  <option value="100">১০০ টি কী (100 Keys)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">কী প্রিফিক্স (Prefix)</label>
                <input
                  type="text"
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value.toUpperCase())}
                  placeholder="যেমন: LS, VIP, RESELLER"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
            </div>

            {/* Product Selection with Tool Logos */}
            <ProductSelect
              value={product}
              onChange={setProduct}
              label="প্রোডাক্ট কাভারেজ"
            />

            {/* Duration and Device Limit Rows */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">মেয়াদকাল</label>
                <select
                  value={planType}
                  onChange={(e) => setPlanType(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="1month">📅 ১ মাস (1 Month - Match)</option>
                  <option value="3months">📅 ৩ মাস</option>
                  <option value="6months">📅 ৬ মাস</option>
                  <option value="yearly">📅 ১ বছর</option>
                  <option value="lifetime">♾️ লাইফটাইম (Lifetime)</option>
                  <option value="trial">⏳ ৭ দিনের ট্রায়াল</option>
                  <option value="custom_days">⚙️ কাস্টম দিন সংখ্যা (Custom Days)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">ডিভাইস লিমিট</label>
                <select
                  value={deviceOption}
                  onChange={(e) => setDeviceOption(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="1">১টি ডিভাইস (1 PC)</option>
                  <option value="2">২টি ডিভাইস (2 PCs)</option>
                  <option value="3">৩টি ডিভাইস (3 PCs)</option>
                  <option value="5">৫টি ডিভাইস (5 PCs)</option>
                  <option value="10">১০টি ডিভাইস (10 PCs)</option>
                  <option value="999">♾️ আনলিমিটেড</option>
                  <option value="custom">⚙️ কাস্টম ডিভাইস সংখ্যা</option>
                </select>
              </div>
            </div>

            {/* Conditional custom inputs for bulk */}
            {(planType === 'custom_days' || deviceOption === 'custom') && (
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-100 dark:bg-slate-950/80 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 animate-fadeIn">
                {planType === 'custom_days' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      কাস্টম দিন সংখ্যা
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="3650"
                      value={customDays}
                      onChange={(e) => setCustomDays(e.target.value)}
                      placeholder="যেমন: 45"
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#C8F532]"
                    />
                  </div>
                )}
                {deviceOption === 'custom' && (
                  <div className={planType !== 'custom_days' ? 'col-span-2' : ''}>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-indigo-500" />
                      <span>কাস্টম ডিভাইস লিমিট সংখ্যা</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10000"
                      value={customDevices}
                      onChange={(e) => setCustomDevices(e.target.value)}
                      placeholder="যেমন: 25"
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#C8F532]"
                    />
                  </div>
                )}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">ব্যাচ নোট</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="যেমন: Reseller Partner A - Batch 1"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-xl transition-all"
              >
                বাতিল
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 text-xs font-bold text-black bg-[#C8F532] hover:bg-[#bbf01f] rounded-xl shadow-lg shadow-[#C8F532]/20 flex items-center gap-1.5 transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'জেনারেট হচ্ছে...' : `${count}টি লাইসেন্স জেনারেট করুন`}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
