import type { Project } from '../types';

/** Joins class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

/** True when a link is set to something real (not empty and not "#"). */
export function isUsableUrl(url?: string | null): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed !== '' && trimmed !== '#';
}

export function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url.trim());
}

export function isEmail(value?: string | null): value is string {
  return !!value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/** "https://github.com/name" → "name" */
export function githubHandle(url: string) {
  return url.replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/\/+$/, '');
}

/** Projects that should appear: not hidden and with a title. */
export function getVisibleProjects(list: Project[]) {
  return list.filter((p) => !p.hidden && p.title?.trim());
}

/** Two-digit chapter number: 1 → "01". */
export const pad2 = (n: number) => String(n).padStart(2, '0');
