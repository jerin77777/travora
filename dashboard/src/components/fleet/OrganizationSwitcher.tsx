'use client';

import React, { useState, useRef, useEffect } from 'react';
import type { Organization } from '@/types/fleet';
import { Building02, ChevronSelectorVertical, Check, Plus, Globe02 } from '@untitledui/icons';
import { cx } from '@/components/ui/utils';

interface OrganizationSwitcherProps {
  organizations: Organization[];
  currentOrgId: string;
  onSelectOrg: (orgId: string) => void;
  onOpenAddOrgModal: () => void;
}

export function OrganizationSwitcher({
  organizations,
  currentOrgId,
  onSelectOrg,
  onOpenAddOrgModal,
}: OrganizationSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentOrg = organizations.find((o) => o.id === currentOrgId) ||
    organizations[0] || {
      id: 'org-travora-munich',
      name: 'Travora Munich (HQ)',
      code: 'TRV-MUC',
      city: 'Munich',
      country: 'Germany',
      currency: 'INR (₹)',
    };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 text-left transition-colors hover:bg-white dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800 cursor-pointer"
      >
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
            <Building02 className="h-4 w-4" />
          </div>
          <div className="overflow-hidden">
            <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
              {currentOrg.name}
            </div>
            <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">
              {currentOrg.code} • {currentOrg.city}
            </div>
          </div>
        </div>
        <ChevronSelectorVertical className="ml-1 h-4 w-4 shrink-0 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 left-0 z-50 mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
          <div className="border-b border-slate-100 bg-slate-50 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
            Switch Organization
          </div>
          <div className="max-h-52 overflow-y-auto p-1">
            {organizations.map((org) => {
              const isSelected = org.id === currentOrg.id;
              return (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => {
                    onSelectOrg(org.id);
                    setIsOpen(false);
                  }}
                  className={cx(
                    'flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer',
                    isSelected
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800'
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="truncate text-xs font-semibold">{org.name}</div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                      <Globe02 className="h-3 w-3" />
                      {org.code} • {org.city}
                    </div>
                  </div>
                  {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />}
                </button>
              );
            })}
          </div>
          <div className="border-t border-slate-100 p-1.5 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenAddOrgModal();
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Organization
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
