const relative = new Intl.RelativeTimeFormat('en', { numeric: 'always' });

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
  const elements = [...document.querySelectorAll('time[data-publication-time]')];
  const refresh = () => {
    for (const element of elements) {
      const timestamp = element.dateTime;
      let label = publicationLabel(timestamp);
      if (element.dataset.timeKind === 'generated' && label) label = label.replace(/^Published/, 'Generated').replace(/^Publishes/, 'Generates').replace(/^Publishing/, 'Generating');
      if (!label) continue;
      const exact = new Date(timestamp).toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'long' });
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
