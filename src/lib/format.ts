export function formatDate(date: Date | string, locale = 'en-US'): string {
  const d = date instanceof Date ? date : new Date(date);
  return d.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: '2-digit', timeZone: 'UTC' });
}

export function formatYear(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  return String(d.getUTCFullYear());
}

export function isoDate(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  return d.toISOString().slice(0, 10);
}
