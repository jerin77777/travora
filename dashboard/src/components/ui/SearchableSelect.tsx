'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, SearchLg, Plus, Check } from '@untitledui/icons';
import { cx } from './utils';

export interface SearchableSelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  allowAddCustom?: boolean;
  onAddCustom?: (newValue: string) => void;
  customAddLabel?: string;
  required?: boolean;
  className?: string;
}

export function SearchableSelect({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select an option...',
  allowAddCustom = false,
  onAddCustom,
  customAddLabel = 'Add custom',
  required = false,
  className,
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = options.filter((opt) =>
    opt.toLowerCase().includes(search.toLowerCase())
  );

  const exactMatch = options.some(
    (opt) => opt.toLowerCase() === search.trim().toLowerCase()
  );

  const handleAddCustom = () => {
    const trimmed = search.trim();
    if (!trimmed) return;
    onAddCustom?.(trimmed);
    onChange(trimmed);
    setSearch('');
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={cx('relative flex flex-col gap-1.5', className)}>
      {label && (
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
      )}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-left text-sm text-slate-900 shadow-xs transition-colors hover:border-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white cursor-pointer"
      >
        <span className={cx(!value && 'text-slate-400')}>{value || placeholder}</span>
        <ChevronDown className={cx('h-4 w-4 text-slate-400 transition-transform', isOpen && 'rotate-180')} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 z-50 mt-1.5 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
          <div className="border-b border-slate-100 p-2 dark:border-slate-800">
            <div className="relative flex items-center">
              <SearchLg className="pointer-events-none absolute left-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search or type..."
                autoFocus
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="max-h-52 overflow-y-auto p-1">
            {filtered.map((opt) => {
              const selected = opt === value;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setSearch('');
                    setIsOpen(false);
                  }}
                  className={cx(
                    'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer',
                    selected
                      ? 'bg-emerald-50 text-emerald-700 font-semibold dark:bg-emerald-950/50 dark:text-emerald-300'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800'
                  )}
                >
                  <span>{opt}</span>
                  {selected && <Check className="h-3.5 w-3.5 text-emerald-600" />}
                </button>
              );
            })}

            {filtered.length === 0 && !allowAddCustom && (
              <div className="px-3 py-4 text-center text-xs text-slate-400">No matches found</div>
            )}

            {allowAddCustom && search.trim() && !exactMatch && (
              <button
                type="button"
                onClick={handleAddCustom}
                className="mt-1 flex w-full items-center gap-2 rounded-lg border border-dashed border-emerald-300 bg-emerald-50/60 px-3 py-2 text-left text-xs font-semibold text-emerald-700 hover:bg-emerald-100/70 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                {customAddLabel}: &ldquo;{search.trim()}&rdquo;
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
