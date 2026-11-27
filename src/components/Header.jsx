import React from 'react';
import { Search, RefreshCw, Plus, Calendar, Menu } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';

export default function Header({
  title = 'Dashboard',
  search,
  setSearch,
  onRefresh,
  isRefreshing,
  onOpenCreate,
  onToggleMobileMenu
}) {
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 pb-5 pt-1 border-b border-slate-200/80 dark:border-[#1A1D27]">
      {/* Title & Mobile Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 rounded-xl bg-white dark:bg-[#141620] border border-slate-200 dark:border-[#222634] text-slate-700 dark:text-slate-200 shadow-sm"
            title="Open Menu"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {title}
            </h1>
          </div>
        </div>

        {/* Mobile New License CTA */}
        <button
          onClick={onOpenCreate}
          className="md:hidden flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-[#090A0F] font-bold text-xs rounded-xl shadow-sm transition-all"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>New</span>
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
        {/* Search */}
        <div className="relative flex-1 sm:flex-initial">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            value={search || ''}
            onChange={(e) => setSearch && setSearch(e.target.value)}
            placeholder="Search licenses, keys, users..."
            className="w-full sm:w-56 bg-white dark:bg-[#141620] border border-slate-200 dark:border-[#202434] rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-all shadow-sm"
          />
        </div>

        {/* Date Display */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-white dark:bg-[#141620] border border-slate-200 dark:border-[#202434] rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 shadow-sm">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span>{dateStr}</span>
        </div>

        {/* Theme Switcher */}
        <ThemeSwitcher />

        {/* Refresh */}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          title="Refresh Data"
          className="p-2 bg-white dark:bg-[#141620] border border-slate-200 dark:border-[#202434] hover:bg-slate-50 dark:hover:bg-[#1A1D2B] text-slate-600 dark:text-slate-300 rounded-xl transition-all shadow-sm disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-emerald-500' : ''}`} />
        </button>

        {/* New License CTA (Desktop) */}
        <button
          onClick={onOpenCreate}
          className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-[#090A0F] font-bold text-xs rounded-xl shadow-sm transition-all"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>New License</span>
        </button>
      </div>
    </header>
  );
}
