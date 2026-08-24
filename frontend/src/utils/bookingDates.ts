export const BOOKING_RANGE_DAYS = 14;

export const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function startOfToday(): Date {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

export function buildAvailableDates(start: Date = startOfToday()): Date[] {
  const dates: Date[] = [];
  for (let i = 0; i < BOOKING_RANGE_DAYS; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    if (!isWeekend(d)) {
      dates.push(d);
    }
  }
  return dates;
}

export interface CalendarWeek {
  weekStart: Date;
  days: (Date | null)[];
}

export function buildCalendarWeeks(dates: Date[]): CalendarWeek[] {
  const weeks: CalendarWeek[] = [];
  for (const date of dates) {
    const colIndex = date.getDay() - 1;
    const weekStart = new Date(date);
    weekStart.setDate(date.getDate() - colIndex);
    const weekKey = toDateKey(weekStart);
    let week = weeks.find((w) => toDateKey(w.weekStart) === weekKey);
    if (!week) {
      week = { weekStart, days: [null, null, null, null, null] };
      weeks.push(week);
    }
    week.days[colIndex] = date;
  }
  return weeks;
}

export function getMonthBoundaryKeys(dates: Date[]): Set<string> {
  const keys = new Set<string>();
  for (let i = 1; i < dates.length; i++) {
    const prev = dates[i - 1];
    const curr = dates[i];
    if (curr.getMonth() !== prev.getMonth() || curr.getFullYear() !== prev.getFullYear()) {
      keys.add(toDateKey(curr));
    }
  }
  return keys;
}

export function formatMonthLabel(dates: Date[]): string {
  if (dates.length === 0) {
    return '';
  }
  const first = dates[0];
  const last = dates[dates.length - 1];
  const firstLabel = first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  if (first.getMonth() === last.getMonth() && first.getFullYear() === last.getFullYear()) {
    return firstLabel;
  }
  return `${firstLabel} - ${last.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
}

export function formatDateTrigger(date: Date): string {
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}
