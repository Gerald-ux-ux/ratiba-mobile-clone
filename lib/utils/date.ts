import { addDays, format, isSameDay, parseISO } from "date-fns";

export function isTodayISO(dateISO: string): boolean {
  const d = parseISO(dateISO);
  return isSameDay(d, new Date());
}

export function isTomorrowISO(dateISO: string): boolean {
  const d = parseISO(dateISO);
  const tomorrow = addDays(new Date(), 1);
  return isSameDay(d, tomorrow);
}

export function formatDayLabel(dateISO: string): string {
  return format(parseISO(dateISO), "eee d");
}

export function toUpperAmPm(time: string): string {
  return time.replace(/am|pm/gi, (m) => m.toUpperCase());
}

export function formatTimeRange(startTime: string, endTime: string): string {
  return `${toUpperAmPm(startTime)} - ${toUpperAmPm(endTime)}`;
}
