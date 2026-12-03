'use client';

import React from 'react';
import { cx } from './utils';

export interface TabItem {
  id: string;
  label: string;
  badge?: number | string;
  icon?: React.ReactNode;
}

export function Tabs({
  items,
  selectedKey,
  onSelectionChange,
  variant = 'button-minimal',
  className,
}: {
  items: TabItem[];
  selectedKey: string;
  onSelectionChange: (key: string) => void;
  variant?: 'button-minimal' | 'underline';
  className?: string;
}) {
  if (variant === 'underline') {
    return (
      <div className={cx('flex items-center gap-6 border-b border-slate-200 dark:border-slate-800 overflow-x-auto', className)}>
        {items.map((item) => {
          const active = item.id === selectedKey;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectionChange(item.id)}
              className={cx(
                'relative flex items-center gap-2 border-b-2 pb-3 pt-1 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer',
                active
                  ? 'border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              )}
            >
              {item.icon}
              {item.label}
              {item.badge !== undefined && (
                <span
                  className={cx(
                    'rounded-full px-2 py-0.5 text-xs font-bold',
                    active
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={cx(
        'inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900',
        className
      )}
    >
      {items.map((item) => {
        const active = item.id === selectedKey;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectionChange(item.id)}
            className={cx(
              'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap',
              active
                ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/80 dark:bg-slate-800 dark:text-white dark:ring-slate-700'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            )}
          >
            {item.icon}
            {item.label}
            {item.badge !== undefined && (
              <span
                className={cx(
                  'rounded-full px-1.5 py-0.5 text-[10px] font-bold',
                  active
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-slate-200/70 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                )}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
