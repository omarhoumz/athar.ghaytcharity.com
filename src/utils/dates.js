// Calendar dates are 'YYYY-MM-DD' strings. Never pass them to new Date(str):
// that parses as UTC midnight and shifts the day in other time zones.

const MONTHS = {
  // Moroccan month names
  ar: [
    'يناير',
    'فبراير',
    'مارس',
    'أبريل',
    'ماي',
    'يونيو',
    'يوليوز',
    'غشت',
    'شتنبر',
    'أكتوبر',
    'نونبر',
    'دجنبر',
  ],
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  fr: [
    'janvier',
    'février',
    'mars',
    'avril',
    'mai',
    'juin',
    'juillet',
    'août',
    'septembre',
    'octobre',
    'novembre',
    'décembre',
  ],
}

const parts = (iso) => iso.split('-').map(Number)

export function formatDay(iso, locale) {
  const [, m, d] = parts(iso)
  return `${d} ${MONTHS[locale][m - 1]}`
}

// Whole days from today (in Morocco) until the given calendar date.
export function daysUntil(iso, now = new Date()) {
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Casablanca',
  }).format(now)
  const [ty, tm, td] = parts(today)
  const [y, m, d] = parts(iso)
  return Math.round(
    (Date.UTC(y, m - 1, d) - Date.UTC(ty, tm - 1, td)) / 86_400_000,
  )
}
