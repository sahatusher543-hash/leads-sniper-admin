import React, { useState } from 'react';
import {
  Search,
  Copy,
  Check,
  Smartphone,
  Edit2,
  Trash2,
  Power,
  Download,
  AlertCircle,
  Clock,
  CheckCircle2,
  XCircle,
  Ban,
  Calendar
} from 'lucide-react';

export default function LicenseTable({
  licenses = [],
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

  const handleCopy = (key) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const getFolderName = (folderId) => {
    if (!folderId) return null;
    const f = folders.find(item => item.id === folderId);
    return f ? f.name : folderId;
  };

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
        return <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[11px] font-semibold">3-in-1 Bundle</span>;
      case 'leads_sniper_pro':
        return <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-semibold">Google Maps</span>;
      case 'yellowpages_scraper':
        return <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[11px] font-semibold">Yellow Pages</span>;
      case 'google_search_scraper':
        return <span className="px-2 py-0.5 rounded-md bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[11px] font-semibold">Google Search</span>;
      case 'domain_email_extractor':
        return <span className="px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-400 border border-sky-500/20 text-[11px] font-semibold">Domain Extractor</span>;
      default:
        return <span className="px-2 py-0.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 text-[11px] font-semibold">General</span>;
    }
  };

  const getExpiryDisplay = (expiresAt, planType) => {
    if (!expiresAt || planType === 'lifetime') {
      return (
        <span className="inline-flex items-center gap-1 text-emerald-500 dark:text-emerald-400 text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Lifetime</span>
        </span>
      );
    }
    const exp = new Date(expiresAt);
    const isPast = exp.getTime() < Date.now();
    const daysLeft = Math.ceil((exp.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

    if (isPast) {
      return (
        <span className="inline-flex items-center gap-1 text-rose-500 dark:text-rose-400 text-xs font-semibold">
          <XCircle className="w-3.5 h-3.5" />
          <span>Expired ({exp.toLocaleDateString()})</span>
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-300 text-xs font-medium">
        <Clock className="w-3.5 h-3.5 text-amber-500" />
        <span>{daysLeft}d remaining ({exp.toLocaleDateString()})</span>
      </span>
    );
  };

  return (
    <div className="bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-[#1E222D] rounded-2xl overflow-hidden shadow-sm transition-all">
      {/* Controls Header */}
      <div className="p-4 sm:p-5 border-b border-slate-200/80 dark:border-[#1C202B] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search key, client name, email..."
            className="w-full bg-slate-50 dark:bg-[#151822] border border-slate-200 dark:border-[#222634] rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-all"
          />
        </div>

        {/* Filters & Export */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Folder Filter */}
          {folders.length > 0 && (
            <select
              value={folderFilter}
              onChange={(e) => setFolderFilter(e.target.value)}
              className="bg-slate-50 dark:bg-[#151822] border border-slate-200 dark:border-[#222634] text-slate-700 dark:text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-emerald-500"
            >
              <option value="all">All Folders ({folders.length})</option>
              {folders.map(f => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
          )}

          {/* Product Filter */}
          <select
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            className="bg-slate-50 dark:bg-[#151822] border border-slate-200 dark:border-[#222634] text-slate-700 dark:text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All Tools</option>
            <option value="leads_sniper_pro">Google Maps Scraper</option>
            <option value="yellowpages_scraper">Yellow Pages Scraper</option>
            <option value="google_search_scraper">Google Search Scraper</option>
            <option value="domain_email_extractor">Domain Email Extractor</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 dark:bg-[#151822] border border-slate-200 dark:border-[#222634] text-slate-700 dark:text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="SUSPENDED">Suspended</option>
            <option value="EXPIRED">Expired</option>
          </select>

          {/* Export */}
          <button
            onClick={exportToCSV}
            title="Export CSV"
            className="px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-[#1A1D2B] hover:bg-slate-200 dark:hover:bg-[#232736] border border-slate-200 dark:border-[#282C3D] rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-[#1E222D] text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/60 dark:bg-[#13151F]">
              <th className="py-3 px-4">License Key</th>
              <th className="py-3 px-4">Client / Folder</th>
              <th className="py-3 px-4">Tool</th>
              <th className="py-3 px-4">Validity</th>
              <th className="py-3 px-4">Machines</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#1C202B] text-xs">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-12 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <AlertCircle className="w-6 h-6 text-slate-400 dark:text-slate-600" />
                    <p className="font-semibold text-slate-600 dark:text-slate-400">No licenses found</p>
                    <p className="text-[11px] text-slate-400">Try adjusting your search or create a new key.</p>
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
                    className={`hover:bg-slate-50/70 dark:hover:bg-[#151822] transition-colors ${
                      isSuspended ? 'bg-rose-500/5' : ''
                    }`}
                  >
                    {/* Key */}
                    <td className="py-3 px-4 font-mono font-bold">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-900 dark:text-white bg-slate-100 dark:bg-[#1A1D2B] px-2 py-1 rounded-lg border border-slate-200 dark:border-[#252A3B]">
                          {lic.key}
                        </span>
                        <button
                          onClick={() => handleCopy(lic.key)}
                          title="Copy Key"
                          className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
                        >
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </td>

                    {/* Customer */}
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {lic.customerName || 'Direct Customer'}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        {lic.customerEmail && (
                          <span className="text-[11px] text-slate-400 font-mono">{lic.customerEmail}</span>
                        )}
                        {folderName && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                            {folderName}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Product */}
                    <td className="py-3 px-4">
                      {getProductBadge(lic.product)}
                    </td>

                    {/* Expiry */}
                    <td className="py-3 px-4">
                      <div>
                        {getExpiryDisplay(lic.expiresAt, lic.planType)}
                        {startDateStr && (
                          <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <Calendar className="w-3 h-3" />
                            <span>Issued: {startDateStr}</span>
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Devices */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => onViewDevices(lic)}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#1A1D2B] hover:bg-slate-200 dark:hover:bg-[#252A3B] border border-slate-200 dark:border-[#252A3B] text-slate-700 dark:text-slate-300 font-mono text-[11px] transition-all"
                      >
                        <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="font-bold">{activeCount}</span>
                        <span className="text-slate-500">/</span>
                        <span>{maxCount >= 99 ? '∞' : maxCount}</span>
                      </button>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      {lic.status === 'ACTIVE' ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                          <Ban className="w-3 h-3" />
                          Suspended
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onToggleStatus(lic.key || lic.id, lic.status)}
                          title={lic.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                          className={`p-1.5 rounded-lg transition-all ${
                            lic.status === 'ACTIVE'
                              ? 'text-slate-400 hover:text-amber-400 hover:bg-amber-500/10'
                              : 'text-emerald-400 hover:bg-emerald-500/10'
                          }`}
                        >
                          <Power className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => onEdit(lic)}
                          title="Edit"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E222D] transition-all"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => onDelete(lic.key || lic.id)}
                          title="Delete"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

      {/* Footer */}
      <div className="p-3.5 border-t border-slate-200/80 dark:border-[#1C202B] bg-slate-50/50 dark:bg-[#0E1017] text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
        <span>Showing <strong>{filtered.length}</strong> of <strong>{licenses.length}</strong> licenses</span>
        <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>Live Firestore Sync</span>
        </span>
      </div>
    </div>
  );
}
