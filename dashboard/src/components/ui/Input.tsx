'use client';

import React from 'react';
import { cx } from './utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  iconLeading?: React.ReactNode;
  iconTrailing?: React.ReactNode;
  containerClassName?: string;
}

export function Input({
  label,
  hint,
  error,
  iconLeading,
  iconTrailing,
  containerClassName,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id || React.useId();

  return (
    <div className={cx('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {label}
          {props.required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {iconLeading && (
          <div className="pointer-events-none absolute left-3 flex items-center text-slate-400">
            {iconLeading}
          </div>
        )}
        <input
          id={inputId}
          className={cx(
            'w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-slate-900 shadow-xs transition-all placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500',
            error
              ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/20 dark:border-rose-700'
              : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20 dark:border-slate-700 dark:focus:border-emerald-500',
            iconLeading ? 'pl-9' : undefined,
            iconTrailing ? 'pr-9' : undefined,
            className
          )}
          {...props}
        />
        {iconTrailing && (
          <div className="absolute right-3 flex items-center text-slate-400">{iconTrailing}</div>
        )}
      </div>
      {error && <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>}
      {!error && hint && <p className="text-xs text-slate-500 dark:text-slate-400">{hint}</p>}
    </div>
  );
}
