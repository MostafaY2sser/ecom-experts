import { type ClassValue, clsx } from 'clsx';

// Using tailwind-merge v3 / v4 compatible merging.
// In Tailwind v4, twMerge works out of the box. Let's export standard twMerge from tailwind-merge.
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
