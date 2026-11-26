import React from 'react';
import {
  LayoutDashboard,
  KeyRound,
  FolderKanban,
  Smartphone,
  BarChart3,
  Layers,
  CheckCircle2,
  BookOpen,
  LogOut,
  UserCheck,
  Sparkles,
  X,
  Store,
  Settings
} from 'lucide-react';

export default function Sidebar({
  activeTab,
  setActiveTab,
  licenseCount,
  activeCount,
  folderCount = 0,
  deviceCount,
  resellerCount = 0,
  userRole = 'admin',
  userName = 'Joy Dev',
  onOpenCreate,
  onOpenBulk,
  onOpenTester,
  onOpenGuide,
  onOpenSettings,
  onLogout,
  isMobileOpen = false,
  onCloseMobile
}) {
  const baseMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'licenses', label: 'Licenses', icon: KeyRound, badge: activeCount },
    { id: 'folders', label: 'Folders & Pages', icon: FolderKanban, badge: folderCount },
    { id: 'devices', label: 'Devices', icon: Smartphone, badge: deviceCount },
  ];

  if (userRole === 'admin') {
    baseMenuItems.push({ id: 'resellers', label: 'Resellers & Agency', icon: Store, badge: resellerCount });
  }

  baseMenuItems.push(
    { id: 'extensions', label: 'Extensions', icon: Layers },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 }
  );

  const menuItems = baseMenuItems;

  const handleSelectTab = (id) => {
    setActiveTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full">
      {/* Top Section */}
      <div>
        {/* Brand / Logo */}
        <div className="p-5 sm:p-6 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#C8F532] flex items-center justify-center text-black font-black text-xs shadow-lg shadow-[#C8F532]/20">
              <span className="tracking-tighter font-extrabold text-sm">::</span>
            </div>
            <div>
              <span className="font-extrabold text-white text-base tracking-wider uppercase font-['Plus_Jakarta_Sans',sans-serif]">
                LEADS SNIPER
              </span>
            </div>
          </div>

          {/* Close button for mobile */}
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#22242A]"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="px-4 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#C8F532] text-black shadow-md shadow-[#C8F532]/20 font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-[#22242A]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-black text-[#C8F532]'
                        : 'bg-[#C8F532] text-black'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* Quick Action Tools in Sidebar */}
          <div className="pt-5 pb-2 px-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Tools &amp; Actions
            </span>
          </div>

          <button
            onClick={() => {
              onOpenCreate();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-[#22242A] transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#C8F532]" />
            <span>New License</span>
          </button>

          <button
            onClick={() => {
              onOpenBulk();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-[#22242A] transition-all"
          >
            <UserCheck className="w-4 h-4 text-indigo-400" />
            <span>Bulk Generator</span>
          </button>

          <button
            onClick={() => {
              onOpenTester();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-[#22242A] transition-all"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>License Tester</span>
          </button>

          <button
            onClick={() => {
              onOpenGuide();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-[#22242A] transition-all"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Setup Guide</span>
          </button>
        </nav>
      </div>

      {/* Bottom User Profile Section */}
      <div className="p-4 border-t border-[#26282E] space-y-3">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-950/20 rounded-xl transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>

        <div
          onClick={onOpenSettings}
          className="flex items-center justify-between p-2 rounded-xl bg-[#202127] hover:bg-[#282a32] cursor-pointer transition-all border border-transparent hover:border-slate-700"
          title="আইডি ও পাসওয়ার্ড পরিবর্তন করুন"
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-indigo-500 flex items-center justify-center font-bold text-white text-[11px] shrink-0 shadow-inner">
              {userName ? userName.slice(0, 2).toUpperCase() : 'JD'}
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-white truncate">{userName || 'Joy Dev'}</div>
              <div className="text-[10px] text-slate-400 truncate">
                {userRole === 'reseller' ? 'Reseller Partner' : 'Super Administrator'}
              </div>
            </div>
          </div>
          <Settings className="w-3.5 h-3.5 text-slate-400 hover:text-white shrink-0" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex w-64 bg-[#18191D] text-slate-300 flex-col justify-between shrink-0 min-h-screen border-r border-[#26282E] select-none sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (with backdrop) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex animate-fadeIn">
          {/* Backdrop */}
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          />

          {/* Sliding Drawer */}
          <aside className="relative w-72 max-w-[85vw] bg-[#18191D] text-slate-300 flex flex-col justify-between h-full border-r border-[#26282E] shadow-2xl z-10 overflow-y-auto">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}