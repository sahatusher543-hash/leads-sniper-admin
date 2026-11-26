import React, { useState, useEffect } from 'react';
import { Trash2, RotateCcw, Smartphone } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MetricCards from './components/MetricCards';
import RecentLicensesWidget from './components/RecentLicensesWidget';
import ActivityBarChartWidget from './components/ActivityBarChartWidget';
import GrowthAreaChartWidget from './components/GrowthAreaChartWidget';
import TopExtensionsWidget from './components/TopExtensionsWidget';
import LicenseTable from './components/LicenseTable';
import FolderManager from './components/FolderManager';
import ResellerManager from './components/ResellerManager';
import AdminSettingsModal from './components/AdminSettingsModal';
import CreateLicenseModal from './components/CreateLicenseModal';
import BulkGenerateModal from './components/BulkGenerateModal';
import EditLicenseModal from './components/EditLicenseModal';
import DevicesModal from './components/DevicesModal';
import LicenseTesterModal from './components/LicenseTesterModal';
import SetupGuideModal from './components/SetupGuideModal';
import LoginGate from './components/LoginGate';
import { ThemeProvider } from './context/ThemeContext';

import {
  getAllLicenses,
  createLicense,
  updateLicense,
  deleteLicense,
  toggleLicenseStatus,
  getAllFolders,
  createFolder,
  updateFolder,
  deleteFolder,
  revokeDeviceFromLicense,
  getAllResellers
} from './services/licenseService';

function DashboardContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('ls_admin_auth') === 'true';
  });

  const [userRole, setUserRole] = useState(() => {
    return sessionStorage.getItem('ls_user_role') || 'admin';
  });

  const [userName, setUserName] = useState(() => {
    return sessionStorage.getItem('ls_user_name') || 'Joy Dev';
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [licenses, setLicenses] = useState([]);
  const [folders, setFolders] = useState([]);
  const [resellers, setResellers] = useState([]);
  const [selectedFolderFilter, setSelectedFolderFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [search, setSearch] = useState('');

  // Modals state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createDefaultFolderId, setCreateDefaultFolderId] = useState(null);
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [isTesterOpen, setIsTesterOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editingLicense, setEditingLicense] = useState(null);
  const [viewingDevicesLicense, setViewingDevicesLicense] = useState(null);

  // Toast
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const loadData = async () => {
    try {
      setIsRefreshing(true);
      const [licensesData, foldersData, resellersData] = await Promise.all([
        getAllLicenses(),
        getAllFolders(),
        getAllResellers()
      ]);
      setLicenses(licensesData);
      setFolders(foldersData);
      setResellers(resellersData);
    } catch (err) {
      console.error(err);
      showToast('Error loading data: ' + err.message, 'error');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const loadLicenses = async () => {
    try {
      setIsRefreshing(true);
      const data = await getAllLicenses();
      setLicenses(data);
    } catch (err) {
      console.error(err);
      showToast('Error loading licenses: ' + err.message, 'error');
    } finally {
      setIsRefreshing(false);
    }
  };

  const loadFoldersOnly = async () => {
    try {
      const data = await getAllFolders();
      setFolders(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const handleCreate = async (data) => {
    await createLicense(data);
    showToast(`License '${data.key}' created successfully!`);
    await loadLicenses();
  };

  const handleUpdate = async (key, updates) => {
    await updateLicense(key, updates);
    showToast(`License '${key}' updated!`);
    await loadLicenses();
  };

  const handleDelete = async (key) => {
    if (confirm(`Are you sure you want to delete license '${key}'? This cannot be undone.`)) {
      await deleteLicense(key);
      showToast(`License '${key}' deleted!`);
      await loadLicenses();
    }
  };

  const handleToggleStatus = async (key, currentStatus) => {
    await toggleLicenseStatus(key, currentStatus);
    const nextStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    showToast(`License '${key}' is now ${nextStatus}!`);
    await loadLicenses();
  };

  const handleRevokeDevice = async (licenseKey, deviceId) => {
    if (!confirm('আপনি কি এই ডিভাইসটি লাইসেন্স থেকে বিচ্ছিন্ন (Revoke) করতে চান? এতে করে এই ডিভাইসে টুলটি বন্ধ হয়ে যাবে এবং ১টি নতুন ডিভাইসের স্লট খালি হবে।')) {
      return;
    }
    try {
      await revokeDeviceFromLicense(licenseKey, deviceId);
      showToast('ডিভাইস সফলভাবে রিমুভ করা হয়েছে!');
      await loadLicenses();
    } catch (err) {
      showToast('ডিভাইস রিমুভ ব্যর্থ: ' + err.message, 'error');
    }
  };

  const handleClearAllDevices = async () => {
    if (!confirm('আপনি কি সমস্ত লাইসেন্সের কানেক্টেড টেস্ট ডিভাইস একসাথে মুছে দিতে চান?')) {
      return;
    }
    try {
      for (const lic of licenses) {
        if (lic.activatedDevices && lic.activatedDevices.length > 0) {
          await updateLicense(lic.key, { activatedDevices: [] });
        }
      }
      showToast('সমস্ত ডিভাইস সফলভাবে রিসেট করা হয়েছে!');
      await loadLicenses();
    } catch (err) {
      showToast('রিসেট ব্যর্থ: ' + err.message, 'error');
    }
  };

  // Folder Operations
  const handleCreateFolder = async (folderData) => {
    const newF = await createFolder(folderData);
    setFolders(prev => [newF, ...prev]);
    showToast(`Folder '${folderData.name}' created!`);
    await loadFoldersOnly();
  };

  const handleUpdateFolder = async (id, folderData) => {
    await updateFolder(id, folderData);
    setFolders(prev => prev.map(f => f.id === id ? { ...f, ...folderData } : f));
    showToast(`Folder updated!`);
    await loadFoldersOnly();
  };

  const handleDeleteFolder = async (id) => {
    if (confirm('Are you sure you want to delete this folder?')) {
      await deleteFolder(id);
      setFolders(prev => prev.filter(f => f.id !== id));
      showToast(`Folder deleted!`);
      await loadFoldersOnly();
      await loadLicenses();
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('ls_admin_auth');
    sessionStorage.removeItem('ls_user_role');
    sessionStorage.removeItem('ls_user_name');
    sessionStorage.removeItem('ls_reseller_data');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <LoginGate
        onAuthenticated={() => {
          setIsAuthenticated(true);
          setUserRole(sessionStorage.getItem('ls_user_role') || 'admin');
          setUserName(sessionStorage.getItem('ls_user_name') || 'Joy Dev');
        }}
      />
    );
  }

  const activeCount = licenses.filter(l => l.status === 'ACTIVE').length;
  const totalDevices = licenses.reduce((sum, l) => sum + (l.activatedDevices?.length || 0), 0);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard';
      case 'licenses': return 'License Management';
      case 'folders': return 'Folders & Landing Pages';
      case 'devices': return 'Active Devices';
      case 'resellers': return 'Resellers & Agency Management';
      case 'extensions': return 'Supported Extensions';
      case 'analytics': return 'Usage Analytics';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] dark:bg-[#0E0F12] text-slate-900 dark:text-slate-100 flex font-['Plus_Jakarta_Sans',sans-serif] transition-colors">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div
            className={`px-4 py-3 rounded-xl border text-xs font-semibold shadow-2xl backdrop-blur-md flex items-center gap-2 ${
              toast.type === 'error'
                ? 'bg-red-50 dark:bg-red-950/90 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
                : 'bg-black text-[#C8F532] border-[#C8F532]/40 shadow-xl'
            }`}
          >
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Sidebar - Matching Reference Image */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        licenseCount={licenses.length}
        activeCount={activeCount}
        folderCount={folders.length}
        deviceCount={totalDevices}
        resellerCount={resellers.length}
        userRole={userRole}
        userName={userName}
        onOpenCreate={() => {
          setCreateDefaultFolderId(null);
          setIsCreateOpen(true);
        }}
        onOpenBulk={() => setIsBulkOpen(true)}
        onOpenTester={() => setIsTesterOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onLogout={handleLogout}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <main className="flex-1 p-3.5 sm:p-6 md:p-8 max-w-[1600px] w-full mx-auto space-y-6">
          {/* Header Bar */}
          <Header
            title={getPageTitle()}
            search={search}
            setSearch={setSearch}
            onRefresh={loadData}
            isRefreshing={isRefreshing}
            onOpenCreate={() => {
              setCreateDefaultFolderId(null);
              setIsCreateOpen(true);
            }}
            onToggleMobileMenu={() => setIsMobileMenuOpen(prev => !prev)}
          />

          {/* Tab: Dashboard View (Exact Reference Image Style) */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Row 1: 4 Metric Cards */}
              <MetricCards licenses={licenses} />

              {/* Row 2: 2-Column Grid Matching Reference */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Current Licenses */}
                  <RecentLicensesWidget
                    licenses={licenses}
                    onViewAll={() => setActiveTab('licenses')}
                    onEdit={(lic) => setEditingLicense(lic)}
                  />

                  {/* Activations Per Day (Striped Green Bars) */}
                  <ActivityBarChartWidget />
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Active Licenses Growth (Purple Curve Area Chart) */}
                  <GrowthAreaChartWidget />

                  {/* Most Active Extensions Table */}
                  <TopExtensionsWidget licenses={licenses} />
                </div>
              </div>
            </div>
          )}

          {/* Tab: Full Licenses Management Table */}
          {activeTab === 'licenses' && (
            <div className="space-y-6 animate-fadeIn">
              <LicenseTable
                licenses={licenses}
                folders={folders}
                initialFolderFilter={selectedFolderFilter}
                onEdit={(lic) => setEditingLicense(lic)}
                onDelete={handleDelete}
                onToggleStatus={handleToggleStatus}
                onViewDevices={(lic) => setViewingDevicesLicense(lic)}
              />
            </div>
          )}

          {/* Tab: Folders & Landing Pages */}
          {activeTab === 'folders' && (
            <div className="space-y-6 animate-fadeIn">
              <FolderManager
                folders={folders}
                licenses={licenses}
                onCreateFolder={handleCreateFolder}
                onUpdateFolder={handleUpdateFolder}
                onDeleteFolder={handleDeleteFolder}
                onSelectFolder={(fId) => {
                  setSelectedFolderFilter(fId);
                  setActiveTab('licenses');
                }}
                onAddLicenseToFolder={(fId) => {
                  setCreateDefaultFolderId(fId);
                  setIsCreateOpen(true);
                }}
              />
            </div>
          )}

          {/* Tab: Devices Overview */}
          {activeTab === 'devices' && (
            <div className="bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">Active Connected Devices</h2>
                  <p className="text-xs text-slate-400">Total {totalDevices} machine(s) linked to licenses</p>
                </div>
                {totalDevices > 0 && (
                  <button
                    onClick={handleClearAllDevices}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/40 hover:bg-rose-100 dark:hover:bg-rose-900/40 transition-all self-start sm:self-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset All Devices</span>
                  </button>
                )}
              </div>

              {licenses.flatMap(l => (l.activatedDevices || []).map(d => ({ ...d, licenseKey: l.key }))).length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-400 space-y-2">
                  <Smartphone className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600" />
                  <p className="font-semibold text-slate-600 dark:text-slate-300">কোনো একটিভ ডিভাইস পাওয়া যায়নি</p>
                  <p className="text-slate-400">গ্রাহক যখন এক্সটেনশনে লাইসেন্স কী সক্রিয় করবেন, তাদের মেশিন এখানে দেখা যাবে।</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {licenses.flatMap(l => (l.activatedDevices || []).map(d => ({ ...d, licenseKey: l.key }))).map((dev, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-between items-center text-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-slate-900 dark:text-white">{dev.name || 'Personal PC'}</span>
                          {(() => {
                            const str = `${dev.name || ''} ${dev.platform || ''}`.toLowerCase();
                            if (str.includes('edge')) {
                              return <span className="px-2 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 font-bold text-[10px] border border-cyan-200 dark:border-cyan-800/50">Microsoft Edge</span>;
                            }
                            if (str.includes('safari') && !str.includes('chrome')) {
                              return <span className="px-2 py-0.5 rounded-md bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 font-bold text-[10px] border border-sky-200 dark:border-sky-800/50">Apple Safari</span>;
                            }
                            if (str.includes('brave')) {
                              return <span className="px-2 py-0.5 rounded-md bg-orange-50 dark:bg-orange-950 text-orange-600 dark:text-orange-400 font-bold text-[10px] border border-orange-200 dark:border-orange-800/50">Brave Browser</span>;
                            }
                            if (str.includes('opera')) {
                              return <span className="px-2 py-0.5 rounded-md bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 font-bold text-[10px] border border-red-200 dark:border-red-800/50">Opera Browser</span>;
                            }
                            if (str.includes('desktop') || str.includes('electron') || str.includes('dsk')) {
                              return <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 font-bold text-[10px] border border-purple-200 dark:border-purple-800/50">Desktop App</span>;
                            }
                            return <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold text-[10px] border border-blue-200 dark:border-blue-800/50">Google Chrome</span>;
                          })()}
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">{dev.platform || 'Windows'}</span>
                        </div>
                        <div className="font-mono text-[11px] text-slate-400">Key: {dev.licenseKey}</div>
                        <div className="text-[10px] text-slate-400">Fingerprint: {dev.deviceId}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-bold text-[10px]">
                          Active
                        </span>
                        <button
                          onClick={() => handleRevokeDevice(dev.licenseKey, dev.deviceId)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-all"
                          title="এই ডিভাইসটি মুছে ফেলুন (Revoke Device)"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab: Resellers & Agency Partners */}
          {activeTab === 'resellers' && (
            <ResellerManager
              resellers={resellers}
              licenses={licenses}
              onRefresh={loadData}
              showToast={showToast}
            />
          )}

          {/* Tab: Extensions */}
          {activeTab === 'extensions' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
              <TopExtensionsWidget licenses={licenses} />
              <div className="md:col-span-2 bg-white dark:bg-[#1A1B22] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Extension Integration Status</h2>
                <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                  <p>All 4 tools have been fully hooked to Firebase Firestore:</p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-500 dark:text-slate-400">
                    <li><strong>Google Maps (Leads Sniper Pro)</strong>: Firebase license lock verified.</li>
                    <li><strong>Yellowpages Scraper Leads Sniper</strong>: Firebase license lock verified.</li>
                    <li><strong>Google Search SERP Scraper</strong>: Firebase license lock verified.</li>
                    <li><strong>Domain Email Extractor Desktop App</strong>: Firebase license lock verified.</li>
                  </ul>
                  <p className="pt-2 text-slate-400">Licenses issued from this admin portal unlock all 4 tools instantly.</p>
                </div>
              </div>
            </div>
          )}

          {/* Tab: Analytics */}
          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
              <GrowthAreaChartWidget />
              <ActivityBarChartWidget />
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      <CreateLicenseModal
        isOpen={isCreateOpen}
        onClose={() => {
          setIsCreateOpen(false);
          setCreateDefaultFolderId(null);
        }}
        onCreate={handleCreate}
        folders={folders}
        defaultFolderId={createDefaultFolderId}
      />

      <BulkGenerateModal
        isOpen={isBulkOpen}
        onClose={() => setIsBulkOpen(false)}
        onBulkSuccess={loadLicenses}
        folders={folders}
      />

      <EditLicenseModal
        isOpen={!!editingLicense}
        license={editingLicense}
        onClose={() => setEditingLicense(null)}
        onUpdate={handleUpdate}
      />

      <DevicesModal
        isOpen={!!viewingDevicesLicense}
        license={viewingDevicesLicense}
        onClose={() => setViewingDevicesLicense(null)}
        onDeviceRevoked={loadLicenses}
      />

      <LicenseTesterModal
        isOpen={isTesterOpen}
        onClose={() => setIsTesterOpen(false)}
      />

      <SetupGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      <AdminSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onUpdated={(auth) => {
          setUserName(auth.name || 'Joy Dev');
          showToast('Admin Profile ও লগইন সেটিংস আপডেট হয়েছে!');
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DashboardContent />
    </ThemeProvider>
  );
}
