'use client';

import React from 'react';
import { cx } from './utils';

export type BadgeColor = 'gray' | 'brand' | 'success' | 'warning' | 'error' | 'blue' | 'purple' | 'indigo';
export type BadgeSize = 'sm' | 'md' | 'lg';
export type BadgeType = 'pill-color' | 'badge-color' | 'modern';

export interface BadgeProps {
  color?: BadgeColor;
  size?: BadgeSize;
  type?: BadgeType;
  dot?: boolean;
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

const colorMap: Record<BadgeColor, { bg: string; dot: string }> = {
  gray: {
    bg: 'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
    dot: 'bg-slate-500',
  },
  brand: {
    bg: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/60',
    dot: 'bg-emerald-500',
  },
  success: {
    bg: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/60',
    dot: 'bg-emerald-500',
  },
  warning: {
    bg: 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800/60',
    dot: 'bg-amber-500',
  },
  error: {
    bg: 'bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800/60',
    dot: 'bg-rose-500',
  },
  blue: {
    bg: 'bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60',
    dot: 'bg-blue-500',
  },
  purple: {
    bg: 'bg-purple-50 text-purple-700 ring-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:ring-purple-800/60',
    dot: 'bg-purple-500',
  },
  indigo: {
    bg: 'bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:ring-indigo-800/60',
    dot: 'bg-indigo-500',
  },
};

const sizeMap: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs gap-1.5',
  md: 'px-2.5 py-0.5 text-xs gap-1.5',
  lg: 'px-3 py-1 text-sm gap-2',
};

export function Badge({
  color = 'gray',
  size = 'md',
  type = 'pill-color',
  dot = false,
  icon,
  className,
  children,
}: BadgeProps) {
  const radius = type === 'pill-color' ? 'rounded-full' : 'rounded-md';
  const modernStyle =
    type === 'modern'
      ? 'bg-white text-slate-700 ring-slate-200 shadow-xs dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700'
      : colorMap[color].bg;

  return (
    <span
      className={cx(
        'inline-flex items-center font-semibold ring-1 ring-inset whitespace-nowrap',
        radius,
        sizeMap[size],
        modernStyle,
        className
      )}
    >
      {dot && <span className={cx('h-1.5 w-1.5 rounded-full shrink-0', colorMap[color].dot)} />}
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
}
