import React, { useState } from 'react';
import {
  Users2,
  Plus,
  Copy,
  Check,
  Trash2,
  Power,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Edit2,
  Store,
  Layers,
  KeyRound,
  X,
  AlertCircle
} from 'lucide-react';
import { createReseller, updateReseller, deleteReseller } from '../services/licenseService';

export default function ResellerManager({ resellers = [], licenses = [], onRefresh, showToast }) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [editingReseller, setEditingReseller] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [quota, setQuota] = useState('50');
  const [allowedProducts, setAllowedProducts] = useState('all');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Calculate stats
  const totalResellers = resellers.length;
  const activeResellers = resellers.filter(r => r.status === 'ACTIVE').length;
  const totalAllocatedQuota = resellers.reduce((sum, r) => sum + (Number(r.quota) || 0), 0);

  // Calculate actual licenses created by each reseller
  const getResellerLicenseCount = (resellerId, resellerUsername) => {
    return licenses.filter(l => 
      l.resellerId === resellerId || 
      (l.notes && l.notes.includes(resellerUsername))
    ).length;
  };

  const handleOpenCreate = () => {
    setName('');
    setBrandName('');
    setUsername(`reseller_${Math.floor(100 + Math.random() * 900)}`);
    setPassword(`pass_${Math.random().toString(36).slice(2, 8)}`);
    setQuota('50');
    setAllowedProducts('all');
    setNotes('');
    setIsCreateOpen(true);
  };

  const handleSaveReseller = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert('Username এবং Password প্রদান করা আবশ্যক!');
      return;
    }

    setIsLoading(true);
    try {
      if (editingReseller) {
        await updateReseller(editingReseller.id, {
          name,
          brandName: brandName || name,
          username: username.trim().toLowerCase(),
          password: password.trim(),
          quota: Number(quota) || 50,
          allowedProducts,
          notes
        });
        showToast(`Reseller '${name}' updated!`);
      } else {
        await createReseller({
          name,
          brandName: brandName || name,
          username: username.trim().toLowerCase(),
          password: password.trim(),
          quota: Number(quota) || 50,
          allowedProducts,
          notes
        });
        showToast(`New Reseller Panel for '${name}' created!`);
      }
      setIsCreateOpen(false);
      setEditingReseller(null);
      if (onRefresh) onRefresh();
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCredentials = (r) => {
    const origin = window.location.origin;
    const text = `🌟 Leads Sniper Reseller Access 🌟\nPortal URL: ${origin}\nUser ID: ${r.username}\nPassword: ${r.password}\nAllowed License Quota: ${r.quota} Licenses\nBrand: ${r.brandName || r.name}`;
    navigator.clipboard.writeText(text);
    setCopiedId(r.id);
    showToast('লগইন তথ্য ও লিঙ্ক কপি করা হয়েছে!');
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleToggleStatus = async (r) => {
    const nextStatus = r.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    await updateReseller(r.id, { status: nextStatus });
    showToast(`Reseller status changed to ${nextStatus}`);
    if (onRefresh) onRefresh();
  };

  const handleDelete = async (r) => {
    if (!confirm(`Are you sure you want to delete reseller '${r.name}'?`)) return;
    await deleteReseller(r.id);
    showToast(`Reseller '${r.name}' deleted!`);
    if (onRefresh) onRefresh();
  };

  return (
    <div className="space-y-6 animate-fadeIn font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Banner / Header */}
      <div className="bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800/40 flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Resellers &amp; Agency Management</h2>
              <p className="text-xs text-slate-400">রিসেলারদের জন্য স্বতন্ত্র সাব-এডমিন প্যানেল জেনারেট ও নিয়ন্ত্রণ করুন</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#C8F532] hover:bg-[#bbf01f] text-black font-bold text-xs rounded-xl shadow-md transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>নতুন রিসেলার প্যানেল তৈরি করুন</span>
        </button>
      </div>

      {/* Metric summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1A1B22] shadow-sm">
          <div className="text-xs text-slate-400 font-medium">Total Resellers</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{totalResellers}</div>
        </div>
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1A1B22] shadow-sm">
          <div className="text-xs text-slate-400 font-medium">Active Partners</div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{activeResellers}</div>
        </div>
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1A1B22] shadow-sm">
          <div className="text-xs text-slate-400 font-medium">Total Allocated License Quota</div>
          <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">{totalAllocatedQuota}</div>
        </div>
      </div>

      {/* Reseller List */}
      {resellers.length === 0 ? (
        <div className="bg-white dark:bg-[#1A1B22] border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
          <Store className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">কোনো রিসেলার অ্যাকাউন্ট এখনো তৈরি করা হয়নি</p>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            আপনি যাকে টুল বিক্রি করছেন, সে যদি নিজের ক্লায়েন্টদের লাইসেন্স দেওয়ার জন্য আলাদা প্যানেল চায়, তবে উপরে "নতুন রিসেলার প্যানেল তৈরি করুন" বাটনে ক্লিক করুন।
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resellers.map((r) => {
            const count = getResellerLicenseCount(r.id, r.username);
            const quotaNum = Number(r.quota) || 50;
            const percentage = Math.min(100, Math.round((count / quotaNum) * 100));
            const isSuspended = r.status === 'SUSPENDED';

            return (
              <div
                key={r.id}
                className="bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4 hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white">{r.name}</h3>
                      <p className="text-[11px] font-semibold text-purple-600 dark:text-purple-400">{r.brandName || 'Reseller Portal'}</p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isSuspended
                          ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400'
                          : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {r.status || 'ACTIVE'}
                    </span>
                  </div>

                  {/* Login Credentials Box */}
                  <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-slate-500">
                      <span>User ID:</span>
                      <strong className="text-slate-900 dark:text-white font-mono">{r.username}</strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-500">
                      <span>Password:</span>
                      <strong className="text-slate-900 dark:text-white font-mono">{r.password}</strong>
                    </div>
                  </div>

                  {/* Quota Progress Bar */}
                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">License Quota</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300">
                        {count} / {quotaNum} ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleCopyCredentials(r)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all"
                  >
                    {copiedId === r.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === r.id ? 'Copied!' : 'Login Details'}</span>
                  </button>

                  <button
                    onClick={() => handleToggleStatus(r)}
                    className={`p-2 rounded-xl border transition-all ${
                      isSuspended
                        ? 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                        : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'
                    }`}
                    title={isSuspended ? 'সক্রিয় করুন' : 'সাময়িক স্থগিত করুন'}
                  >
                    <Power className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(r)}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-rose-600 hover:border-rose-200 transition-all"
                    title="ডিলিট করুন"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal: Create/Edit Reseller Panel */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 border border-purple-200 dark:border-purple-800">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {editingReseller ? 'Edit Reseller' : 'নতুন রিসেলার প্যানেল তৈরি করুন'}
                  </h2>
                  <p className="text-xs text-slate-400">রিসেলারের নিজস্ব ব্র্যান্ড নাম ও কোটা সেট করুন</p>
                </div>
              </div>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveReseller} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                  রিসেলারের নাম (Person / Client Name) *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tanvir Ahmed"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                  ব্র্যান্ড / কোম্পানির নাম (Reseller Agency Brand)
                </label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="e.g. LeadGen Pro Agency"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Login User ID *
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. tanvir_agency"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Password *
                  </label>
                  <input
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="e.g. agency@2026"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 font-mono"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    লাইসেন্স কোটা (Max Licenses Allowed)
                  </label>
                  <input
                    type="number"
                    value={quota}
                    onChange={(e) => setQuota(e.target.value)}
                    placeholder="e.g. 50"
                    min="1"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    অনুমোদিত টুলস
                  </label>
                  <select
                    value={allowedProducts}
                    onChange={(e) => setAllowedProducts(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="all">সব ৪টি এক্সটেনশন ও সফটওয়্যার</option>
                    <option value="leads_sniper_pro">Google Maps Scraper শুধুমাত্র</option>
                    <option value="yellowpages_scraper">Yellowpages Scraper শুধুমাত্র</option>
                    <option value="google_search_scraper">Google Search Scraper শুধুমাত্র</option>
                    <option value="domain_email_extractor">Domain Email Extractor শুধুমাত্র</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-5 py-2 text-xs font-bold bg-[#C8F532] hover:bg-[#bbf01f] text-black rounded-xl shadow-md transition-all flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>{isLoading ? 'সংরক্ষণ হচ্ছে...' : 'রিসেলার প্যানেল তৈরি করুন'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
