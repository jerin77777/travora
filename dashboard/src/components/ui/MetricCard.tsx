'use client';

import React from 'react';
import { cx } from './utils';
import { Badge, type BadgeColor } from './Badge';

export interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: {
    label: string;
    color?: BadgeColor;
  };
  accentColor?: 'emerald' | 'blue' | 'amber' | 'rose' | 'purple' | 'slate';
  className?: string;
}

const iconBgMap = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-800/50',
  blue: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800/50',
  amber: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800/50',
  rose: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-400 dark:border-rose-800/50',
  purple: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-400 dark:border-purple-800/50',
  slate: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
};

export function MetricCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  accentColor = 'emerald',
  className,
}: MetricCardProps) {
  return (
    <div
      className={cx(
        'rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:shadow-sm dark:border-slate-800 dark:bg-slate-900',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </span>
        {icon && (
          <div className={cx('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border', iconBgMap[accentColor])}>
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <div className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{value}</div>
        {trend && (
          <Badge color={trend.color || 'success'} size="sm">
            {trend.label}
          </Badge>
        )}
      </div>

      {subtitle && <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
    </div>
  );
}
