import React, { useState } from 'react';
import {
  Search,
  Filter,
  Copy,
  Check,
  Smartphone,
  Edit2,
  Trash2,
  Power,
  Download,
  AlertCircle,
  ExternalLink,
  Clock,
  CheckCircle2,
  XCircle,
  Ban,
  Folder,
  Calendar
} from 'lucide-react';

export default function LicenseTable({
  licenses,
  folders = [],
  initialFolderFilter = 'all',
  onEdit,
  onDelete,
  onToggleStatus,
  onViewDevices
}) {
  const [search, setSearch] = useState('');
  const [productFilter, setProductFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [folderFilter, setFolderFilter] = useState(initialFolderFilter);
  const [copiedKey, setCopiedKey] = useState(null);

  React.useEffect(() => {
    if (initialFolderFilter) {
      setFolderFilter(initialFolderFilter);
    }
  }, [initialFolderFilter]);

  // Copy to clipboard
  const handleCopy = (key) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Helper to map folderId to Folder Name
  const getFolderName = (folderId) => {
    if (!folderId) return null;
    const f = folders.find(item => item.id === folderId);
    return f ? f.name : folderId;
  };

  // Filter logic
  const filtered = licenses.filter(lic => {
    const s = search.toLowerCase().trim();
    const matchSearch =
      !s ||
      lic.key?.toLowerCase().includes(s) ||
      lic.customerName?.toLowerCase().includes(s) ||
      lic.customerEmail?.toLowerCase().includes(s) ||
      lic.notes?.toLowerCase().includes(s);

    const matchProduct = productFilter === 'all' || lic.product === productFilter;
    const matchFolder = folderFilter === 'all' || lic.folderId === folderFilter;
    
    let matchStatus = true;
    if (statusFilter === 'ACTIVE') matchStatus = lic.status === 'ACTIVE';
    if (statusFilter === 'SUSPENDED') matchStatus = lic.status === 'SUSPENDED';
    if (statusFilter === 'EXPIRED') {
      const isExp = lic.status === 'EXPIRED' || (lic.expiresAt && new Date(lic.expiresAt).getTime() < Date.now());
      matchStatus = isExp;
    }

    return matchSearch && matchProduct && matchFolder && matchStatus;
  });

  // Export to CSV
  const exportToCSV = () => {
    if (filtered.length === 0) return;
    const headers = ['License Key', 'Customer Name', 'Customer Email', 'Folder', 'Status', 'Product', 'Plan Type', 'Active Date', 'Expires At', 'Max Devices', 'Active Devices', 'Notes'];
    const rows = filtered.map(l => [
      l.key,
      `"${l.customerName || ''}"`,
      `"${l.customerEmail || ''}"`,
      `"${getFolderName(l.folderId) || 'None'}"`,
      l.status,
      l.product,
      l.planType,
      l.startDate ? new Date(l.startDate).toLocaleDateString() : (l.createdAt ? new Date(l.createdAt).toLocaleDateString() : ''),
      l.expiresAt || 'Lifetime',
      l.maxDevices || 1,
      l.activatedDevices?.length || 0,
      `"${l.notes || ''}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `leads_sniper_licenses_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getProductBadge = (prod) => {
    switch (prod) {
      case 'all':
        return <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 text-[11px] font-medium">3-in-1 Bundle</span>;
      case 'leads_sniper_pro':
        return <span className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30 text-[11px] font-medium">Google Maps</span>;
      case 'yellowpages_scraper':
        return <span className="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 text-[11px] font-medium">Yellowpages</span>;
      case 'google_search_scraper':
        return <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 text-[11px] font-medium">Google Search</span>;
      case 'domain_email_extractor':
        return <span className="px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30 text-[11px] font-medium">Domain Email</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px]">{prod}</span>;
    }
  };

  const getExpiryDisplay = (expiresAt, planType) => {
    if (!expiresAt || planType === 'lifetime') {
      return (
        <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>লাইফটাইম</span>
        </span>
      );
    }
    const exp = new Date(expiresAt);
    const isPast = exp.getTime() < Date.now();
    const daysLeft = Math.ceil((exp.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

    if (isPast) {
      return (
        <span className="flex items-center gap-1 text-rose-600 dark:text-rose-400 text-xs font-medium">
          <XCircle className="w-3.5 h-3.5" />
          <span>মেয়াদ শেষ ({exp.toLocaleDateString()})</span>
        </span>
      );
    }

    return (
      <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300 text-xs">
        <Clock className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
        <span>{daysLeft} দিন বাকি ({exp.toLocaleDateString()})</span>
      </span>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden backdrop-blur-sm shadow-sm transition-all">
      {/* Controls Header */}
      <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800/80 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="কী, গ্রাহকের নাম, ইমেইল দিয়ে সার্চ করুন..."
            className="w-full bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Filters & Export */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Folder Filter */}
          {folders.length > 0 && (
            <select
              value={folderFilter}
              onChange={(e) => setFolderFilter(e.target.value)}
              className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-[#C8F532]"
            >
              <option value="all">📁 সব ফোল্ডার ({folders.length})</option>
              {folders.map(f => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
          )}

          {/* Product Filter */}
          <select
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
          >
            <option value="all">সব এক্সটেনশন ও সফটওয়্যার</option>
            <option value="leads_sniper_pro">Google Maps (Leads Sniper Pro)</option>
            <option value="yellowpages_scraper">Yellowpages Scraper</option>
            <option value="google_search_scraper">Google Search SERP</option>
            <option value="domain_email_extractor">Domain Email Extractor</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
          >
            <option value="all">সকল স্ট্যাটাস</option>
            <option value="ACTIVE">একটিভ (Active)</option>
            <option value="SUSPENDED">সাসপেন্ডেড (Suspended)</option>
            <option value="EXPIRED">মেয়াদ শেষ (Expired)</option>
          </select>

          {/* Export */}
          <button
            onClick={exportToCSV}
            title="CSV ফাইল হিসেবে ডাউনলোড করুন"
            className="px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700/80 border border-slate-300 dark:border-slate-700/80 rounded-xl flex items-center gap-1.5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV Export</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800/80 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/70 dark:bg-slate-950/50">
              <th className="py-3.5 px-4">লাইসেন্স কী (License Key)</th>
              <th className="py-3.5 px-4">গ্রাহক ও ফোল্ডার</th>
              <th className="py-3.5 px-4">প্রোডাক্ট</th>
              <th className="py-3.5 px-4">মেয়াদ ও অটো-ম্যাচ</th>
              <th className="py-3.5 px-4">ডিভাইস লিমিট</th>
              <th className="py-3.5 px-4">স্ট্যাটাস</th>
              <th className="py-3.5 px-4 text-right">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-12 text-center text-slate-400 dark:text-slate-500">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <AlertCircle className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-400">কোনো লাইসেন্স পাওয়া যায়নি</p>
                    <p className="text-xs text-slate-500">নতুন লাইসেন্স তৈরি করতে উপরে "নতুন লাইসেন্স" বাটনে ক্লিক করুন।</p>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((lic) => {
                const isCopied = copiedKey === lic.key;
                const activeCount = lic.activatedDevices?.length || 0;
                const maxCount = lic.maxDevices || 1;
                const isSuspended = lic.status === 'SUSPENDED';
                const folderName = getFolderName(lic.folderId);
                const startDateStr = lic.startDate 
                  ? new Date(lic.startDate).toLocaleDateString() 
                  : (lic.createdAt ? new Date(lic.createdAt).toLocaleDateString() : null);

                return (
                  <tr
                    key={lic.key}
                    className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors ${
                      isSuspended ? 'bg-red-50/50 dark:bg-red-950/10 opacity-75' : ''
                    }`}
                  >
                    {/* Key & Copy */}
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-white">
                      <div className="flex items-center gap-2">
                        <span className="text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800/50">
                          {lic.key}
                        </span>
                        <button
                          onClick={() => handleCopy(lic.key)}
                          title="কপি করুন"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                        >
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </td>

                    {/* Customer & Folder */}
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900 dark:text-slate-200">{lic.customerName || 'Anonymous'}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        {lic.customerEmail && (
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">{lic.customerEmail}</span>
                        )}
                        {folderName && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#C8F532]/20 text-emerald-800 dark:text-[#C8F532] border border-[#C8F532]/30">
                            📁 {folderName}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Product */}
                    <td className="py-3.5 px-4">
                      {getProductBadge(lic.product)}
                    </td>

                    {/* Expiry & Match dates */}
                    <td className="py-3.5 px-4">
                      <div>
                        {getExpiryDisplay(lic.expiresAt, lic.planType)}
                        {startDateStr && (
                          <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            <span>Active from: {startDateStr}</span>
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Devices */}
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => onViewDevices(lic)}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-700/60 border border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all"
                      >
                        <Smartphone className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span className="font-semibold">{activeCount}</span>
                        <span className="text-slate-400 dark:text-slate-500">/</span>
                        <span>{maxCount >= 99 ? 'Unlimited' : maxCount}</span>
                      </button>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      {lic.status === 'ACTIVE' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse"></span>
                          সক্রিয় (Active)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 dark:bg-red-500/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-500/30">
                          <Ban className="w-3 h-3" />
                          সাসপেন্ডেড
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Toggle Status */}
                        <button
                          onClick={() => onToggleStatus(lic.key || lic.id, lic.status)}
                          title={lic.status === 'ACTIVE' ? 'সাসপেন্ড করুন' : 'একটিভ করুন'}
                          className={`p-1.5 rounded-lg transition-all ${
                            lic.status === 'ACTIVE'
                              ? 'text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30'
                              : 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
                          }`}
                        >
                          <Power className="w-4 h-4" />
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() => onEdit(lic)}
                          title="সম্পাদনা করুন"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => onDelete(lic.key || lic.id)}
                          title="ডিলিট করুন"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer info */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/40 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
        <span>প্রদর্শিত হচ্ছে: <strong>{filtered.length}</strong> / <strong>{licenses.length}</strong> লাইসেন্স</span>
        <span className="text-[11px] text-slate-400 dark:text-slate-500">Firestore লাইভ সিনক্রোনাইজেশন চালু আছে</span>
      </div>
    </div>
  );
}
