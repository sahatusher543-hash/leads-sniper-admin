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

  const handleSelectTab = (id) => {
    setActiveTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full bg-[#0D0F15] text-slate-300 select-none">
      {/* Top: Brand & Nav */}
      <div>
        {/* Brand Header */}
        <div className="p-5 pb-5 flex items-center justify-between border-b border-[#1A1D27]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-[#090A0F] font-black shadow-md shadow-emerald-500/20">
              <span className="font-mono text-sm leading-none tracking-tighter">LS</span>
            </div>
            <div>
              <div className="text-xs font-bold text-white tracking-wider uppercase font-mono">
                LEADS SNIPER
              </div>
              <div className="text-[10px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Cloud Console</span>
              </div>
            </div>
          </div>

          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1A1D27]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Primary Navigation */}
        <div className="px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Workspace
          </div>

          {baseMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#151822]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400 stroke-[2.2]' : 'text-slate-500 stroke-[1.8]'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold font-mono ${
                      isActive
                        ? 'bg-emerald-400 text-black'
                        : 'bg-[#1C202B] text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Quick Tools */}
        <div className="px-3 pt-2 space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Operations
          </div>

          <button
            onClick={() => {
              onOpenCreate();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-[#151822] transition-all"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 stroke-[1.8]" />
            <span>Create License</span>
          </button>

          <button
            onClick={() => {
              onOpenBulk();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-[#151822] transition-all"
          >
            <UserCheck className="w-4 h-4 text-cyan-400 stroke-[1.8]" />
            <span>Batch Generator</span>
          </button>

          <button
            onClick={() => {
              onOpenTester();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-[#151822] transition-all"
          >
            <CheckCircle2 className="w-4 h-4 text-indigo-400 stroke-[1.8]" />
            <span>License Validator</span>
          </button>

          <button
            onClick={() => {
              onOpenGuide();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-[#151822] transition-all"
          >
            <BookOpen className="w-4 h-4 text-amber-400 stroke-[1.8]" />
            <span>Setup &amp; Config</span>
          </button>
        </div>
      </div>

      {/* Bottom Profile / Account */}
      <div className="p-3 border-t border-[#1A1D27] space-y-2">
        <div
          onClick={onOpenSettings}
          className="flex items-center justify-between p-2 rounded-xl bg-[#141620] hover:bg-[#1A1D2B] cursor-pointer transition-all border border-[#202434]"
          title="Account security & credentials"
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold text-[11px] shrink-0 font-mono">
              {userName ? userName.slice(0, 2).toUpperCase() : 'JD'}
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-semibold text-white truncate">{userName || 'Joy Dev'}</div>
              <div className="text-[10px] text-slate-400 truncate">
                {userRole === 'reseller' ? 'Partner Account' : 'Root Administrator'}
              </div>
            </div>
          </div>
          <Settings className="w-3.5 h-3.5 text-slate-400 hover:text-white shrink-0" />
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-1.5 text-[11px] font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-950/20 rounded-lg transition-all"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex w-60 shrink-0 min-h-screen border-r border-[#1A1D27] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex animate-fadeIn">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
          />
          <aside className="relative w-64 max-w-[85vw] h-full shadow-2xl z-10 overflow-y-auto">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
