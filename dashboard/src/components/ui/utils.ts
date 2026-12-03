import { twMerge } from 'tailwind-merge';

export function cx(...classes: Array<string | undefined | null | false>) {
  return twMerge(classes.filter(Boolean).join(' '));
}

export function sortCx<T extends Record<string, string | Record<string, string>>>(classes: T): T {
  return classes;
}
