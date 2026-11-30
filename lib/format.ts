export function formatDate(iso: string | null | undefined) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' })
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  })
}

export function formatINR(value: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
}

export function formatLakh(value: number) {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`
  return `₹${(value / 100000).toFixed(1)} L`
}

export function daysBetween(fromIso: string, to: Date = new Date()) {
  return Math.floor((to.getTime() - new Date(fromIso).getTime()) / 86400000)
}

export function toDateInput(d: Date) {
  return d.toISOString().slice(0, 10)
}

export function initials(name: string) {
  return name
    .replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s*/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}

export function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}
