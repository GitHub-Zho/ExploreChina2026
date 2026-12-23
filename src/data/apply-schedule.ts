import { getOpenTrips } from './registry';

// Only send the booking fields to the React island, never full trip content.
const short = (iso: string) => new Date(iso).toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', timeZone: 'UTC',
});

export const tripSchedule = getOpenTrips()
  .filter(t => t.form && t.dates.length && t.priceCad != null)
  .map(t => {
    const { start, end, label } = t.dates[0];
    return {
      id: t.form!.scheduleId,
      route: t.form!.formLabel,
      cities: t.routeName,
      dates: `${short(start)} – ${short(end)}`,
      dateLabel: label,
      start,
      end,
      arrive: t.form!.arrive,
      depart: t.form!.depart,
      price: `$${t.priceCad!.toLocaleString('en-CA')}`,
      priceCad: t.priceCad!,
      color: t.form!.color,
      month: new Date(start).toLocaleDateString('en-US', {
        month: 'long', year: 'numeric', timeZone: 'UTC',
      }),
    };
  });
