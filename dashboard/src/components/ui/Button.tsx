'use client';

import React from 'react';
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components';
import { cx } from './utils';

export type ButtonColor = 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'link-gray' | 'link-color';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps extends Omit<AriaButtonProps, 'className' | 'children'> {
  color?: ButtonColor;
  size?: ButtonSize;
  iconLeading?: React.ReactNode;
  iconTrailing?: React.ReactNode;
  isLoading?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
  md: 'px-3.5 py-2 text-sm gap-1.5 rounded-lg',
  lg: 'px-4 py-2.5 text-sm gap-2 rounded-lg',
  xl: 'px-5 py-3 text-base gap-2 rounded-xl',
};

const colorStyles: Record<ButtonColor, string> = {
  primary:
    'bg-emerald-700 text-white shadow-xs ring-1 ring-inset ring-emerald-700 hover:bg-emerald-800 pressed:bg-emerald-900 dark:bg-emerald-600 dark:ring-emerald-600 dark:hover:bg-emerald-500 disabled:bg-slate-200 disabled:text-slate-400 disabled:ring-slate-200',
  secondary:
    'bg-white text-slate-700 shadow-xs ring-1 ring-inset ring-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-800 disabled:opacity-50',
  tertiary:
    'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white disabled:opacity-50',
  destructive:
    'bg-rose-600 text-white shadow-xs ring-1 ring-inset ring-rose-600 hover:bg-rose-700 pressed:bg-rose-800 disabled:opacity-50',
  'link-gray':
    'bg-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-1 py-0.5 shadow-none ring-0',
  'link-color':
    'bg-transparent text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 px-1 py-0.5 shadow-none ring-0',
};

export function Button({
  color = 'primary',
  size = 'md',
  iconLeading,
  iconTrailing,
  isLoading = false,
  className,
  children,
  isDisabled,
  ...props
}: ButtonProps) {
  return (
    <AriaButton
      isDisabled={isDisabled || isLoading}
      className={cx(
        'inline-flex items-center justify-center font-semibold transition-all duration-150 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed whitespace-nowrap',
        sizeStyles[size],
        colorStyles[color],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        iconLeading
      )}
      {children}
      {!isLoading && iconTrailing}
    </AriaButton>
  );
}
