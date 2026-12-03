'use client';

import React from 'react';
import type { Organization } from '@/types/fleet';
import { SearchLg, Sun, Moon01, Building02, Calendar, LogOut01 } from '@untitledui/icons';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface HeaderProps {
  title: string;
  subtitle: string;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  dateFilter: string;
  setDateFilter: (d: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  notificationCount: number;
  onOpenNotifications: () => void;
  isFirebaseLive?: boolean;
  currentOrg?: Organization;
  onLogout?: () => void;
}

export function Header({
  title,
  subtitle,
  searchQuery,
  setSearchQuery,
  dateFilter,
  setDateFilter,
  isDarkMode,
  toggleDarkMode,
  notificationCount,
  onOpenNotifications,
  isFirebaseLive = false,
  currentOrg,
  onLogout,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-8 py-4 backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/95">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h1>
          {isFirebaseLive && (
            <Badge color="brand" size="sm" dot>
              Live Firestore
            </Badge>
          )}
          {currentOrg && (
            <Badge color="gray" size="sm" icon={<Building02 className="h-3 w-3 text-emerald-600" />}>
              {currentOrg.name}
            </Badge>
          )}
        </div>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Search Input */}
        <div className="relative flex w-64 items-center sm:w-72">
          <SearchLg className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search vehicles, drivers, trips..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-xs text-slate-900 transition-all placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-900"
          />
        </div>

        {/* Date Filter */}
        <div className="relative flex items-center">
          <Calendar className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs font-semibold text-slate-700 shadow-xs focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <option value="Today">Today</option>
            <option value="This week">This week</option>
            <option value="This month">This month</option>
            <option value="This quarter">This quarter</option>
          </select>
        </div>

        {/* Dark Mode Toggle */}
        <button
          type="button"
          onClick={toggleDarkMode}
          aria-label="Toggle dark mode"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
        >
          {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon01 className="h-4 w-4" />}
        </button>

        {/* Sign Out Button */}
        {onLogout && (
          <Button
            color="secondary"
            size="sm"
            onPress={onLogout}
            iconLeading={<LogOut01 className="h-4 w-4 text-rose-600" />}
            className="text-rose-600 border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-900/50 dark:text-rose-400 dark:hover:bg-rose-950/40"
          >
            Sign out
          </Button>
        )}
      </div>
    </header>
  );
}
