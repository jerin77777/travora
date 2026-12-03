'use client';

import React from 'react';
import { Switch } from 'react-aria-components';
import { cx } from './utils';

export interface ToggleProps {
  isSelected: boolean;
  onChange: (isSelected: boolean) => void;
  label?: string;
  description?: string;
  size?: 'sm' | 'md';
  isDisabled?: boolean;
}

export function Toggle({
  isSelected,
  onChange,
  label,
  description,
  size = 'md',
  isDisabled = false,
}: ToggleProps) {
  return (
    <Switch
      isSelected={isSelected}
      onChange={onChange}
      isDisabled={isDisabled}
      className="group inline-flex items-start gap-3 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
    >
      {({ isSelected: selected }) => (
        <>
          <div
            className={cx(
              'relative shrink-0 rounded-full transition-colors duration-200',
              size === 'sm' ? 'h-5 w-9' : 'h-6 w-11',
              selected
                ? 'bg-emerald-600 dark:bg-emerald-500'
                : 'bg-slate-200 dark:bg-slate-700'
            )}
          >
            <span
              className={cx(
                'absolute top-0.5 left-0.5 rounded-full bg-white shadow-xs transition-transform duration-200',
                size === 'sm' ? 'h-4 w-4' : 'h-5 w-5',
                selected && (size === 'sm' ? 'translate-x-4' : 'translate-x-5')
              )}
            />
          </div>
          {(label || description) && (
            <div className="flex flex-col">
              {label && <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{label}</span>}
              {description && <span className="text-xs text-slate-500 dark:text-slate-400">{description}</span>}
            </div>
          )}
        </>
      )}
    </Switch>
  );
}
