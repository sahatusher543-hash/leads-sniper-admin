import React, { useState, useEffect } from 'react';
import { X, KeyRound, Sparkles, User, Mail, Folder, Calendar, Smartphone, ShieldCheck } from 'lucide-react';
import { generateRandomKey } from '../services/licenseService';
import ProductSelect from './ProductSelect';

export default function CreateLicenseModal({
  isOpen,
  onClose,
  onCreate,
  folders = [],
  defaultFolderId = null
}) {
  if (!isOpen) return null;

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [product, setProduct] = useState('all');
  const [planType, setPlanType] = useState('1month');
  const [customDays, setCustomDays] = useState(30);
  const [customDate, setCustomDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  });
  const [deviceOption, setDeviceOption] = useState('1');
  const [customDevices, setCustomDevices] = useState(5);
  const [prefix, setPrefix] = useState('LS');
  const [customKey, setCustomKey] = useState(generateRandomKey('LS'));
  const [folderId, setFolderId] = useState(defaultFolderId || '');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (defaultFolderId) setFolderId(defaultFolderId);
  }, [defaultFolderId]);

  const handleGenerateNewKey = () => {
    setCustomKey(generateRandomKey(prefix));
  };

  const calculateExpiry = () => {
    if (planType === 'lifetime') return null;
    if (planType === 'custom_date') {
      if (!customDate) return null;
      const d = new Date(customDate + 'T23:59:59');
      return isNaN(d.getTime()) ? null : d.toISOString();
    }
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

  const expiryPreview = calculateExpiry();
  const startDateStr = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  const expiryDateStr = expiryPreview
    ? new Date(expiryPreview).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Lifetime (Never Expires)';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const expiresAt = calculateExpiry();
      await onCreate({
        key: customKey.trim().toUpperCase(),
        customerName: customerName.trim() || 'Direct Customer',
        customerEmail: customerEmail.trim(),
        product,
        planType: planType === 'custom_days' || planType === 'custom_date' ? 'custom' : planType,
        folderId: folderId || null,
        startDate: new Date().toISOString(),
        expiresAt,
        maxDevices: resolvedMaxDevices,
        notes,
        status: 'ACTIVE'
      });
      onClose();
    } catch (err) {
      alert('ত্রুটি হয়েছে: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl transition-all">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#C8F532]/20 text-black dark:text-[#C8F532] border border-[#C8F532]/30">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">নতুন লাইসেন্স কী তৈরি করুন</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Firebase Firestore-এ সরাসরি লাইভ সেভ হবে</p>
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
          {/* Key Preview */}
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              লাইসেন্স কী (License Key)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={customKey}
                onChange={(e) => setCustomKey(e.target.value.toUpperCase())}
                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-2 text-sm font-mono font-bold text-indigo-600 dark:text-[#C8F532] focus:outline-none focus:border-indigo-500"
                required
              />
              <button
                type="button"
                onClick={handleGenerateNewKey}
                title="নতুন কী জেনারেট করুন"
                className="px-3 py-2 text-xs font-medium bg-[#C8F532] hover:bg-[#bbf01f] text-black font-bold rounded-lg flex items-center gap-1 shrink-0 transition-all shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Re-roll</span>
              </button>
            </div>
          </div>

          {/* Folder / Category Selection */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
              <Folder className="w-3.5 h-3.5 text-amber-500" />
              <span>লাইসেন্স ফোল্ডার / ক্লায়েন্ট গ্রুপ (Folder)</span>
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

          {/* Customer Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">গ্রাহকের নাম (Customer Name)</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="যেমন: Tanvir Ahmed"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">ইমেইল (Customer Email)</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="tanvir@example.com"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Product Selection with Real Tool Logos */}
          <ProductSelect
            value={product}
            onChange={setProduct}
            label="লাইসেন্সভুক্ত এক্সটেনশন / সফটওয়্যার"
          />

          {/* Duration & Device Limit Row (Independent Fields) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Duration Selector */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                মেয়াদকাল (Duration / Match)
              </label>
              <select
                value={planType}
                onChange={(e) => setPlanType(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="1month">📅 ১ মাস (1 Month - Match)</option>
                <option value="3months">📅 ৩ মাস (3 Months)</option>
                <option value="6months">📅 ৬ মাস (6 Months)</option>
                <option value="yearly">📅 ১ বছর (1 Year)</option>
                <option value="lifetime">♾️ লাইফটাইম (Lifetime Unlimited)</option>
                <option value="trial">⏳ ৭ দিনের ফ্রি ট্রায়াল (7-Day Trial)</option>
                <option value="custom_days">⚙️ কাস্টম দিন সংখ্যা (Custom Days)</option>
                <option value="custom_date">📅 নির্দিষ্ট তারিখ নির্বাচন (Pick Date)</option>
              </select>
            </div>

            {/* Device Limit Selector */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                ডিভাইস লিমিট (Max Devices)
              </label>
              <select
                value={deviceOption}
                onChange={(e) => setDeviceOption(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="1">১টি ডিভাইস (1 PC / Browser)</option>
                <option value="2">২টি ডিভাইস (2 PCs)</option>
                <option value="3">৩টি ডিভাইস (3 PCs)</option>
                <option value="5">৫টি ডিভাইস (5 PCs - Team)</option>
                <option value="10">১০টি ডিভাইস (10 PCs - Office)</option>
                <option value="999">♾️ আনলিমিটেড ডিভাইস (Unlimited)</option>
                <option value="custom">⚙️ কাস্টম ডিভাইস সংখ্যা (Custom Devices)</option>
              </select>
            </div>
          </div>

          {/* Conditional Custom Inputs Row */}
          {(planType === 'custom_days' || planType === 'custom_date' || deviceOption === 'custom') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-100 dark:bg-slate-950/80 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 animate-fadeIn">
              {/* Custom Duration Input */}
              {planType === 'custom_days' && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    কাস্টম দিনের সংখ্যা (Days)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="3650"
                    value={customDays}
                    onChange={(e) => setCustomDays(e.target.value)}
                    placeholder="যেমন: 15, 45, 90"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#C8F532]"
                  />
                </div>
              )}

              {planType === 'custom_date' && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    নির্দিষ্ট মেয়াদের তারিখ (Exact Expiry Date)
                  </label>
                  <input
                    type="date"
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    min={new Date().toISOString().slice(0, 10)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#C8F532]"
                  />
                </div>
              )}

              {/* Custom Devices Input */}
              {deviceOption === 'custom' && (
                <div className={planType !== 'custom_days' && planType !== 'custom_date' ? 'sm:col-span-2' : ''}>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-indigo-500" />
                    <span>কাস্টম ডিভাইস লিমিট সংখ্যা (Max PCs)</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10000"
                    value={customDevices}
                    onChange={(e) => setCustomDevices(e.target.value)}
                    placeholder="যেমন: 15, 25, 50, 100"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#C8F532]"
                  />
                </div>
              )}
            </div>
          )}

          {/* Automatic Expiry Match & Device Limit Summary Box */}
          <div className="bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
              <Calendar className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <span>শুরু: <strong>{startDateStr}</strong></span>
                <span className="mx-2 text-slate-400">→</span>
                <span>স্বয়ংক্রিয় মেয়াদ: <strong className="text-emerald-700 dark:text-[#C8F532]">{expiryDateStr}</strong></span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-indigo-800 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800/40 self-start sm:self-auto font-semibold">
              <Smartphone className="w-3.5 h-3.5 text-indigo-500" />
              <span>
                ডিভাইস লিমিট: <strong>{resolvedMaxDevices >= 999 ? 'আনলিমিটেড' : `${resolvedMaxDevices} টি`}</strong>
              </span>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">নোট / রেফারেন্স (ঐচ্ছিক)</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="যেমন: Bkash TrxID #829182 বা Gumroad Order"
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Submit Buttons */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-all"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 text-xs font-bold text-black bg-[#C8F532] hover:bg-[#bbf01f] rounded-xl shadow-lg shadow-[#C8F532]/20 flex items-center gap-1.5 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'তৈরি হচ্ছে...' : 'লাইসেন্স ইস্যু করুন'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
