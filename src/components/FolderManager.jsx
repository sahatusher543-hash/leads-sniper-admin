import React, { useState } from 'react';
import {
  FolderPlus,
  Folder,
  ExternalLink,
  Copy,
  Check,
  Edit2,
  Trash2,
  Plus,
  KeyRound,
  Globe,
  User,
  Mail,
  FileText,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function FolderManager({
  folders = [],
  licenses = [],
  onCreateFolder,
  onUpdateFolder,
  onDeleteFolder,
  onSelectFolder,
  onAddLicenseToFolder
}) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingFolder, setEditingFolder] = useState(null);
  const [copiedUrl, setCopiedUrl] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [landingPageUrl, setLandingPageUrl] = useState('');
  const [landingPageTitle, setLandingPageTitle] = useState('');
  const [landingPageDetails, setLandingPageDetails] = useState('');
  const [color, setColor] = useState('indigo');

  const handleCopyUrl = (url) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const handleOpenCreate = () => {
    setName('');
    setDescription('');
    setClientName('');
    setClientEmail('');
    setLandingPageUrl('');
    setLandingPageTitle('');
    setLandingPageDetails('');
    setColor('indigo');
    setIsCreateOpen(true);
  };

  const handleOpenEdit = (f) => {
    setEditingFolder(f);
    setName(f.name || '');
    setDescription(f.description || '');
    setClientName(f.clientName || '');
    setClientEmail(f.clientEmail || '');
    setLandingPageUrl(f.landingPageUrl || '');
    setLandingPageTitle(f.landingPageTitle || '');
    setLandingPageDetails(f.landingPageDetails || '');
    setColor(f.color || 'indigo');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        description: description.trim(),
        clientName: clientName.trim(),
        clientEmail: clientEmail.trim(),
        landingPageUrl: landingPageUrl.trim(),
        landingPageTitle: landingPageTitle.trim(),
        landingPageDetails: landingPageDetails.trim(),
        color
      };

      if (editingFolder) {
        await onUpdateFolder(editingFolder.id, payload);
        setEditingFolder(null);
      } else {
        await onCreateFolder(payload);
        setIsCreateOpen(false);
      }
    } catch (err) {
      alert('ফোল্ডার সেভ করতে সমস্যা হয়েছে: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const colorStyles = {
    indigo: 'border-indigo-500/30 bg-indigo-500/5 text-indigo-400',
    emerald: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400',
    amber: 'border-amber-500/30 bg-amber-500/5 text-amber-400',
    rose: 'border-rose-500/30 bg-rose-500/5 text-rose-400',
    purple: 'border-purple-500/30 bg-purple-500/5 text-purple-400'
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Folder className="w-5 h-5 text-[#C8F532]" />
            <span>License Folders &amp; Landing Pages</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            বিভিন্ন ক্লায়েন্ট, ক্যাম্পেইন বা রিসেলারের জন্য ফোল্ডার তৈরি করুন এবং ল্যান্ডিং পেজের বিবরণ সংরক্ষণ করুন।
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#C8F532] hover:bg-[#bbf01f] text-black font-bold text-xs rounded-xl shadow-md shadow-[#C8F532]/20 transition-all self-start sm:self-auto"
        >
          <FolderPlus className="w-4 h-4 stroke-[2.5]" />
          <span>New Folder</span>
        </button>
      </div>

      {/* Folders Grid */}
      {folders.length === 0 ? (
        <div className="bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-12 text-center space-y-3">
          <Folder className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">এখনও কোনো ফোল্ডার তৈরি করা হয়নি</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            ক্লায়েন্টদের আলাদা প্যাকেজ দিতে বা ক্যাম্পেইন ভিত্তিক লাইসেন্স ভাগ করতে উপরে "New Folder" বাটনে ক্লিক করুন।
          </p>
          <button
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>প্রথম ফোল্ডার তৈরি করুন</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {folders.map((f) => {
            const folderLicenses = licenses.filter(l => l.folderId === f.id);
            const activeFolderLicenses = folderLicenses.filter(l => l.status === 'ACTIVE').length;
            const isCopied = copiedUrl === f.landingPageUrl;

            return (
              <div
                key={f.id}
                className="bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                {/* Header */}
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#C8F532]/10 text-black dark:text-[#C8F532] border border-[#C8F532]/30 flex items-center justify-center font-bold">
                        <Folder className="w-5 h-5 fill-current" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white truncate max-w-[180px]">
                          {f.name}
                        </h3>
                        {f.clientName && (
                          <span className="text-[10px] text-slate-400 flex items-center gap-1">
                            <User className="w-3 h-3" />
                            <span>{f.clientName}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(f)}
                        title="Edit Folder"
                        className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteFolder(f.id)}
                        title="Delete Folder"
                        className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {f.description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                      {f.description}
                    </p>
                  )}
                </div>

                {/* Landing Page Details Card */}
                {f.landingPageUrl && (
                  <div className="bg-slate-50 dark:bg-slate-950/80 p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                        <Globe className="w-3.5 h-3.5 text-indigo-500" />
                        <span>{f.landingPageTitle || 'Landing Page'}</span>
                      </span>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleCopyUrl(f.landingPageUrl)}
                          title="Copy Link"
                          className="p-1 text-slate-400 hover:text-indigo-600 dark:hover:text-white rounded"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <a
                          href={f.landingPageUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="Open Link"
                          className="p-1 text-slate-400 hover:text-indigo-600 dark:hover:text-white rounded"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    <div className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 truncate">
                      {f.landingPageUrl}
                    </div>

                    {f.landingPageDetails && (
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2 pt-1 border-t border-slate-200 dark:border-slate-800">
                        {f.landingPageDetails}
                      </div>
                    )}
                  </div>
                )}

                {/* Footer Count & Actions */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-[11px]">
                    <KeyRound className="w-3.5 h-3.5 text-amber-500" />
                    <span>
                      <strong className="text-slate-900 dark:text-white">{folderLicenses.length}</strong> Licenses
                      ({activeFolderLicenses} active)
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onAddLicenseToFolder(f.id)}
                      title="Add license to this folder"
                      className="px-2.5 py-1 text-[11px] font-bold bg-[#C8F532]/10 hover:bg-[#C8F532]/20 text-black dark:text-[#C8F532] border border-[#C8F532]/30 rounded-lg transition-all"
                    >
                      + Add Key
                    </button>
                    <button
                      onClick={() => onSelectFolder(f.id)}
                      className="px-2.5 py-1 text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg transition-all"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Folder Modal */}
      {(isCreateOpen || editingFolder) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl transition-all">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Folder className="w-5 h-5 text-[#C8F532]" />
                <span>{editingFolder ? 'ফোল্ডার সম্পাদনা করুন' : 'নতুন ফোল্ডার তৈরি করুন'}</span>
              </h3>
              <button
                onClick={() => { setIsCreateOpen(false); setEditingFolder(null); }}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                  ফোল্ডারের নাম (Folder Name) *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: Client A - VIP Marketing Suite"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                  বিবরণ / ক্যাম্পেইন বিবরণ (Description)
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="যেমন: Black Friday Special Promotion"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                    ক্লায়েন্টের নাম (Client Name)
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="যেমন: Tanvir Agency"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                    ক্লায়েন্ট ইমেইল (Client Email)
                  </label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="tanvir@client.com"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Landing Page Section */}
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-indigo-500" />
                  <span>ল্যান্ডিং পেজ বিবরণ (Landing Page Details)</span>
                </span>

                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">
                    ল্যান্ডিং পেজ টাইটেল
                  </label>
                  <input
                    type="text"
                    value={landingPageTitle}
                    onChange={(e) => setLandingPageTitle(e.target.value)}
                    placeholder="যেমন: Exclusive Leads Delivery Portal"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">
                    ল্যান্ডিং পেজ লিঙ্ক (URL)
                  </label>
                  <input
                    type="url"
                    value={landingPageUrl}
                    onChange={(e) => setLandingPageUrl(e.target.value)}
                    placeholder="https://leadsniper.pro/vip-portal/..."
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">
                    অনবোর্ডিং বা ডেলিভারি নোটস (ডাউনলোড লিঙ্ক ও বিস্তারিত)
                  </label>
                  <textarea
                    rows="3"
                    value={landingPageDetails}
                    onChange={(e) => setLandingPageDetails(e.target.value)}
                    placeholder="যেমন: Download Link: https://... | Chrome Extension v4.0.12 | Dedicated Support: @t.me/..."
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => { setIsCreateOpen(false); setEditingFolder(null); }}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-medium rounded-xl"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 bg-[#C8F532] hover:bg-[#bbf01f] text-black font-bold rounded-xl shadow-md transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'সেভ হচ্ছে...' : (editingFolder ? 'আপডেট করুন' : 'তৈরি করুন')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
