// The advertised season is independent of the build date and visa policy.
export const SEASON_YEAR = 2027;

export function summerRoute(slug: string) {
  const id = `${slug}-${SEASON_YEAR}-summer`;
  return { id, url: `/trips/${id}`, urlZh: `/zh/trips/${id}` };
}

// Keep calendar dates in UTC so Toronto and Vercel render the same day.
function seasonDate(monthDay: string) {
  const iso = `${SEASON_YEAR}-${monthDay}`;
  const date = new Date(`${iso}T00:00:00Z`);
  if (date.toISOString().slice(0, 10) !== iso) throw new Error(`Invalid trip date: ${iso}`);
  const en = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const zh = `${date.getUTCMonth() + 1}月${date.getUTCDate()}日`;
  return { iso, en, zh, full: `${en}, ${SEASON_YEAR}`, fullZh: `${SEASON_YEAR}年${zh}` };
}

export function summerSchedule(startMD: string, endMD: string, deadlineMD = '05-31') {
  const start = seasonDate(startMD);
  const end = seasonDate(endMD);
  const deadline = seasonDate(deadlineMD);
  if (deadline.iso > start.iso || start.iso > end.iso) throw new Error('Invalid trip date order');
  return {
    applicationDeadline: deadline.full,
    applicationDeadlineZh: deadline.fullZh,
    departureWindow: start.full,
    departureWindowZh: start.fullZh,
    dates: [{
      start: start.iso, end: end.iso,
      label: `${start.en} – ${end.full}`,
      labelZh: `${start.fullZh} – ${end.zh}`,
    }],
  };
}
