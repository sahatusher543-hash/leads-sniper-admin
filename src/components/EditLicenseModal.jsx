import React, { useState } from 'react';
import { X, Edit2 } from 'lucide-react';
import ProductSelect from './ProductSelect';

export default function EditLicenseModal({ isOpen, onClose, license, onUpdate }) {
  if (!isOpen || !license) return null;

  const [customerName, setCustomerName] = useState(license.customerName || '');
  const [customerEmail, setCustomerEmail] = useState(license.customerEmail || '');
  const [status, setStatus] = useState(license.status || 'ACTIVE');
  const [product, setProduct] = useState(license.product || 'all');
  const [maxDevices, setMaxDevices] = useState(license.maxDevices || 1);
  const [expiresAt, setExpiresAt] = useState(
    license.expiresAt ? license.expiresAt.slice(0, 10) : ''
  );
  const [isLifetime, setIsLifetime] = useState(!license.expiresAt);
  const [notes, setNotes] = useState(license.notes || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const finalExpiry = isLifetime
        ? null
        : expiresAt
        ? new Date(expiresAt + 'T23:59:59.000Z').toISOString()
        : null;

      await onUpdate(license.key, {
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        status,
        product,
        maxDevices: Number(maxDevices),
        expiresAt: finalExpiry,
        planType: isLifetime ? 'lifetime' : 'custom',
        notes
      });
      onClose();
    } catch (err) {
      alert('আপডেটে ত্রুটি: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl transition-all">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/30">
              <Edit2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">লাইসেন্স সম্পাদনা (Edit License)</h2>
              <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">{license.key}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">গ্রাহকের নাম</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">ইমেইল</label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">লাইসেন্স স্ট্যাটাস</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="ACTIVE">সক্রিয় (ACTIVE)</option>
              <option value="SUSPENDED">সাসপেন্ডেড (SUSPENDED)</option>
              <option value="EXPIRED">মেয়াদ শেষ (EXPIRED)</option>
            </select>
          </div>

          {/* Product Selection with Tool Logos */}
          <ProductSelect
            value={product}
            onChange={setProduct}
            label="প্রোডাক্ট কাভারেজ"
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                ডিভাইস লিমিট (Max Devices)
              </label>
              <input
                type="number"
                min="1"
                max="10000"
                value={maxDevices}
                onChange={(e) => setMaxDevices(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 font-semibold"
                placeholder="যেমন: 1, 5, 20, 50"
                required
              />
              <div className="flex items-center gap-1 mt-1.5 flex-wrap">
                {[1, 2, 3, 5, 10, 999].map(num => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setMaxDevices(num)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border transition-all ${
                      Number(maxDevices) === num
                        ? 'bg-[#C8F532] text-black border-[#C8F532]'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {num === 999 ? '♾️ Unlimited' : `${num} PC`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">মেয়াদ উত্তীর্ণের তারিখ</label>
                <label className="flex items-center gap-1 text-[11px] text-indigo-600 dark:text-indigo-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isLifetime}
                    onChange={(e) => setIsLifetime(e.target.checked)}
                    className="rounded bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-indigo-600"
                  />
                  <span>লাইফটাইম</span>
                </label>
              </div>
              {!isLifetime ? (
                <input
                  type="date"
                  value={expiresAt}
                  onChange={(e) => setExpiresAt(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  required={!isLifetime}
                />
              ) : (
                <div className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                  ♾️ লাইফটাইম (কোনো মেয়াদ উত্তীর্ণ হবে না)
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">নোট</label>
            <textarea
              rows="2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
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
              className="px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'আপডেট হচ্ছে...' : 'সেভ করুন'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
