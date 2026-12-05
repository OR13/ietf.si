const relative = new Intl.RelativeTimeFormat('en', { numeric: 'always' });
const relativeDate = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const dayMs = 86400000;

export function checkedDateLabel(date, now = Date.now()) {
  const checked = Date.parse(date);
  if (!Number.isFinite(checked)) return null;
  const days = Math.floor(checked / dayMs) - Math.floor(now / dayMs);
  return `Checked ${relativeDate.format(days, 'day')}`;
}

export function publicationLabel(timestamp, now = Date.now()) {
  const published = Date.parse(timestamp);
  if (!Number.isFinite(published)) return null;
  const seconds = (published - now) / 1000;
  if (Math.abs(seconds) < 60) return seconds > 0 ? 'Publishing shortly' : 'Published just now';
  const units = [[31536000, 'year'], [2592000, 'month'], [86400, 'day'], [3600, 'hour'], [60, 'minute']];
  const [duration, unit] = units.find(([duration]) => Math.abs(seconds) >= duration);
  const count = Math.sign(seconds) * Math.floor(Math.abs(seconds) / duration);
  return `${seconds > 0 ? 'Publishes' : 'Published'} ${relative.format(count, unit)}`;
}

if (typeof document !== 'undefined') {
  const elements = [...document.querySelectorAll('time[data-publication-time], time[data-checked-date]')];
  const refresh = () => {
    for (const element of elements) {
      const timestamp = element.dateTime;
      const dateOnly = element.hasAttribute('data-checked-date');
      let label = dateOnly ? checkedDateLabel(timestamp) : publicationLabel(timestamp);
      if (element.dataset.timeKind === 'generated' && label) label = label.replace(/^Published/, 'Generated').replace(/^Publishes/, 'Generates').replace(/^Publishing/, 'Generating');
      if (!label) continue;
      const exact = new Date(timestamp).toLocaleString(undefined, dateOnly
        ? { dateStyle: 'full', timeZone: 'UTC' }
        : { dateStyle: 'full', timeStyle: 'long' });
      element.textContent = label;
      element.title = exact;
      element.setAttribute('aria-label', `${label}. ${exact}`);
    }
  };
  refresh();
  if (elements.length) {
    setInterval(refresh, 60000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  }
}
