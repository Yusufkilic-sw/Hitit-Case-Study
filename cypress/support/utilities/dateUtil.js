
/**
 * Add days to a Date (returns a new Date instance)
 * @param {Date|string|number} base - Date object, ISO string, or timestamp
 * @param {number} days - number of days to add (use negative to subtract)
 * @returns {Date}
 */
function addDaysToDate(base = new Date(), days = 0) {
  const d = base instanceof Date ? new Date(base) : new Date(base);
  d.setDate(d.getDate() + Number(days));
  return d;
}

/**
 * Format a Date into a simple token-based string.
 * Supported formats: 'DD/MM/YYYY' (default), 'YYYY-MM-DD', 'MM/DD/YYYY'.
 * Falls back to ISO string if unknown.
 * @param {Date} date
 * @param {string} format
 * @returns {string}
 */
function formatDate(date, format = 'DD/MM/YYYY') {
  if (!(date instanceof Date)) date = new Date(date);
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();

  switch ((format || '').toUpperCase()) {
    case 'DD/MM/YYYY':
      return `${dd}/${mm}/${yyyy}`;
    case 'YYYY-MM-DD':
      return `${yyyy}-${mm}-${dd}`;
    case 'MM/DD/YYYY':
      return `${mm}/${dd}/${yyyy}`;
    default:
      return date.toISOString();
  }
}

/**
 * Convert a Date or 'DD/MM/YYYY' string into 'DD MMM YYYY' picker format.
 * Example: '25/10/2025' -> '25 Oct 2025'
 */
function formatToPicker(dateInput) {
  let d;
  if (!dateInput) return '';
  if (dateInput instanceof Date) d = dateInput;
  else {
    const s = String(dateInput);
    const parts = s.split('/');
    if (parts.length === 3) {
      const dd = Number(parts[0]);
      const mm = Number(parts[1]) - 1;
      const yyyy = Number(parts[2]);
      d = new Date(yyyy, mm, dd);
    } else {
      d = new Date(dateInput);
    }
  }
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const dd = String(d.getDate()).padStart(2, '0');
  const mon = months[d.getMonth()];
  const yyyy = d.getFullYear();
  return `${dd} ${mon} ${yyyy}`;
}

/**
 * Return a formatted date for N days from now.
 * @param {number} days
 * @param {string} format
 * @returns {string}
 */
function daysFromNow(days = 0, format = 'DD/MM/YYYY') {
  const d = addDaysToDate(new Date(), days);
  return formatToPicker(d);
}

/**
 * Return today's date formatted.
 * @param {string} format
 * @returns {string}
 */
function today(format = 'DD/MM/YYYY') {
  return formatDate(new Date(), format);
}

module.exports = {
  addDaysToDate,
  formatDate,
  formatToPicker,
  daysFromNow,
  today,
};
