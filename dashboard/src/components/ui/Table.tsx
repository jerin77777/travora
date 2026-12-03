'use client';

import React from 'react';
import { cx } from './utils';

export function TableCard({
  title,
  subtitle,
  badge,
  actions,
  children,
  className,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        'overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900',
        className
      )}
    >
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2.5">
              {title && <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>}
              {badge}
            </div>
            {subtitle && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
          </div>
          {actions && <div className="flex items-center gap-2.5">{actions}</div>}
        </div>
      )}
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

export function Table({ className, children }: { className?: string; children: React.ReactNode }) {
  return <table className={cx('w-full border-collapse text-left text-sm', className)}>{children}</table>;
}

export function TableHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <thead
      className={cx(
        'border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400',
        className
      )}
    >
      {children}
    </thead>
  );
}

export function TableBody({ className, children }: { className?: string; children: React.ReactNode }) {
  return <tbody className={cx('divide-y divide-slate-200 dark:divide-slate-800', className)}>{children}</tbody>;
}

export function TableRow({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <tr
      onClick={onClick}
      className={cx(
        'transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </tr>
  );
}

export function TableHead({ className, children }: { className?: string; children?: React.ReactNode }) {
  return <th className={cx('px-4 py-3 font-semibold whitespace-nowrap', className)}>{children}</th>;
}

export function TableCell({ className, children }: { className?: string; children: React.ReactNode }) {
  return <td className={cx('px-4 py-3.5 text-slate-700 dark:text-slate-300', className)}>{children}</td>;
}
