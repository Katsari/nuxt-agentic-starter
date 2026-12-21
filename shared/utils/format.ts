import { format, formatDistanceToNow, isValid, parseISO } from 'date-fns'

/**
 * Format an ISO date string or Date into a clean human-readable date.
 */
export function formatDisplayDate(input: Date | string, pattern = 'dd MMM yyyy'): string {
  const date = typeof input === 'string' ? parseISO(input) : input
  if (!isValid(date)) {
    return ''
  }
  return format(date, pattern)
}

/**
 * Format an ISO timestamp or Date as a relative duration ("2 minutes ago").
 */
export function formatRelativeTime(input: Date | string): string {
  const date = typeof input === 'string' ? parseISO(input) : input
  if (!isValid(date)) {
    return ''
  }
  return formatDistanceToNow(date, { addSuffix: true })
}

/**
 * Convert arbitrary text into a clean URL-safe kebab-case slug.
 */
export function toSlug(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036F]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
