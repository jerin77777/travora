'use client';

import React from 'react';
import { cx } from './utils';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface AvatarProps {
  src?: string | null;
  alt?: string;
  initials?: string;
  size?: AvatarSize;
  status?: 'online' | 'offline' | 'busy';
  bgColor?: string;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-14 w-14 text-lg',
  '2xl': 'h-16 w-16 text-xl',
};

const statusColorClasses = {
  online: 'bg-emerald-500',
  offline: 'bg-slate-400',
  busy: 'bg-amber-500',
};

export function Avatar({
  src,
  alt = '',
  initials,
  size = 'md',
  status,
  bgColor,
  className,
}: AvatarProps) {
  return (
    <div className={cx('relative inline-flex shrink-0 items-center justify-center rounded-full', className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className={cx('rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700', sizeClasses[size])}
        />
      ) : (
        <div
          style={bgColor ? { backgroundColor: bgColor } : undefined}
          className={cx(
            'flex items-center justify-center rounded-full font-bold text-white ring-1 ring-black/5',
            !bgColor && 'bg-emerald-700',
            sizeClasses[size]
          )}
        >
          {initials || alt.slice(0, 2).toUpperCase() || '?'}
        </div>
      )}
      {status && (
        <span
          className={cx(
            'absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-slate-900',
            statusColorClasses[status]
          )}
        />
      )}
    </div>
  );
}
