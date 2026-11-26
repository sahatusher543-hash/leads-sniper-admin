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
  // Format current date matching "Monday, July 2"
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 pt-1">
      {/* Title & Mobile Hamburger */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 rounded-xl bg-white dark:bg-[#1A1B22] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 shadow-sm"
            title="Open Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-['Plus_Jakarta_Sans',sans-serif]">
            {title}
          </h1>
        </div>

        {/* Mobile New License Quick Button */}
        <button
          onClick={onOpenCreate}
          className="md:hidden flex items-center gap-1 px-3 py-1.5 bg-[#C8F532] hover:bg-[#bbf01f] text-black font-bold text-xs rounded-xl shadow-md shadow-[#C8F532]/20"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>New</span>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        {/* Search */}
        <div className="relative flex-1 sm:flex-initial">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
          <input
            type="text"
            value={search || ''}
            onChange={(e) => setSearch && setSearch(e.target.value)}
            placeholder="Search licenses..."
            className="w-full sm:w-56 bg-white dark:bg-[#1A1B22] border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 shadow-sm"
          />
        </div>

        {/* Date Display (Desktop only) */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-[#1A1B22] border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 shadow-sm">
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
          className="p-2 bg-white dark:bg-[#1A1B22] border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl transition-all shadow-sm"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-indigo-600 dark:text-[#C8F532]' : ''}`} />
        </button>

        {/* New License CTA (Desktop) */}
        <button
          onClick={onOpenCreate}
          className="hidden md:flex items-center gap-1.5 px-3.5 py-2 bg-[#C8F532] hover:bg-[#bbf01f] text-black font-bold text-xs rounded-xl shadow-md shadow-[#C8F532]/20 transition-all"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>New License</span>
        </button>
      </div>
    </div>
  );
}
