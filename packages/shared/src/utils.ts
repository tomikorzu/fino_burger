/**
 * Format a number as currency (ARS by default).
 */
export function formatCurrency(
  amount: number,
  locale = 'es-AR',
  currency = 'ARS',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format a date string to a localized format.
 */
export function formatDate(
  dateStr: string,
  locale = 'es-AR',
  options?: Intl.DateTimeFormatOptions,
): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  });
}

/**
 * Format a time string (HH:mm) to a localized format.
 */
export function formatTime(time: string, locale = 'es-AR'): string {
  const [hours, minutes] = time.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes);
  return date.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Generate an order number like FIN-20260326-001.
 */
export function generateOrderNumber(sequence: number): string {
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
  const seqPart = String(sequence).padStart(3, '0');
  return `FIN-${datePart}-${seqPart}`;
}

/**
 * Slugify a string.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
