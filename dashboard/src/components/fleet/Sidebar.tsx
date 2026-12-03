'use client';

import React from 'react';
import Link from 'next/link';
import type { Organization } from '@/types/fleet';
import {
  LayoutGrid01,
  Truck01,
  Users01,
  MarkerPin01,
  UserCheck01,
  BarChart03,
  Settings01,
  ShieldTick,
  AlertTriangle,
} from '@untitledui/icons';
import { Fuel } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { cx } from '@/components/ui/utils';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  activeCount: number;
  inServiceCount: number;
  alertsCount: number;
}

export function Sidebar({
  currentTab,
  setCurrentTab,
  activeCount,
  inServiceCount,
  alertsCount,
}: SidebarProps) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid01 },
    { id: 'vehicles', label: 'Vehicles', icon: Truck01 },
    { id: 'drivers', label: 'Drivers', icon: Users01 },
    { id: 'trips', label: 'Trips', icon: MarkerPin01 },
    { id: 'customers', label: 'Customers', icon: UserCheck01 },
    { id: 'fuel', label: 'Fuel & Costs', icon: Fuel },
    { id: 'reports', label: 'Reports', icon: BarChart03 },
    { id: 'settings', label: 'Settings', icon: Settings01 },
  ];

  return (
    <aside className="sticky top-0 z-20 flex h-screen w-[264px] min-w-[264px] flex-col justify-between border-r border-slate-200 bg-white px-4 py-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 overflow-y-auto">
        {/* Brand Header */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/40">
          <img src="/logo.png" alt="Travora Fleet" className="h-9 max-w-[148px] object-contain dark:hidden" />
          <img src="/logo-white.png" alt="Travora Fleet" className="hidden h-9 max-w-[148px] object-contain dark:block" />
          <Badge color="brand" size="sm" type="badge-color">
            Fleet
          </Badge>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentTab(item.id)}
                className={cx(
                  'flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-all cursor-pointer',
                  isActive
                    ? 'bg-emerald-50 font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={cx(
                      'h-[18px] w-[18px] shrink-0',
                      isActive ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400'
                    )}
                  />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Fleet Status Summary & Admin Link */}
      <div className="mt-4 flex flex-col gap-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Fleet Status
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Active / On Tour
              </span>
              <span className="font-bold text-slate-900 dark:text-white">{activeCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                In Service
              </span>
              <span className="font-bold text-slate-900 dark:text-white">{inServiceCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />
                Alerts
              </span>
              <span className="font-bold text-rose-600 dark:text-rose-400">{alertsCount}</span>
            </div>
          </div>
        </div>

        <Link
          href="/admin"
          className="flex items-center justify-center gap-2 rounded-lg border border-purple-200 bg-purple-50/70 px-3 py-2 text-xs font-semibold text-purple-700 transition-colors hover:bg-purple-100 dark:border-purple-800/60 dark:bg-purple-950/40 dark:text-purple-300 dark:hover:bg-purple-950/70"
        >
          <ShieldTick className="h-4 w-4" />
          Admin Portal (/admin)
        </Link>
      </div>
    </aside>
  );
}
