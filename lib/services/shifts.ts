import { shiftSectionsMock } from "@/lib/mocks/agenda";
import { ShiftItem, ShiftsResponse } from "@/lib/types/shifts";

function randomId(): string {
  return Math.random().toString(36).slice(2, 10);
}

function sortItems(items: ShiftItem[]) {
  return [...items].sort(
    (a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime)
  );
}

function timeToMinutes(time: string): number {
  // expects 'h:mmam' | 'h:mmpm' or 'h:mma' etc
  const match = time.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i);
  if (!match) return 0;
  const hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2] || "0", 10);
  const ampm = match[3].toLowerCase();
  let h24 = hours % 12;
  if (ampm === "pm") h24 += 12;
  return h24 * 60 + minutes;
}

export async function fetchShifts(): Promise<ShiftsResponse> {
  return shiftSectionsMock.map((section) => ({
    ...section,
    items: sortItems(
      section.items.map((it) => ({
        ...it,
        id: it.id || randomId(),
        status: it.status,
        dayType: it.dayType,
        shiftMembersCount: it.shiftMembersCount,
      }))
    ),
  }));
}

export function getTodayShifts(sections: ShiftsResponse): ShiftItem[] {
  const today = new Date().toISOString().split("T")[0];
  const section = sections.find((s) => s.dateISO === today);
  return section?.items ?? [];
}

export function getTomorrowShifts(sections: ShiftsResponse): ShiftItem[] {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const tomorrow = d.toISOString().split("T")[0];
  const section = sections.find((s) => s.dateISO === tomorrow);
  return section?.items ?? [];
}

export function toSectionListData(sections: ShiftsResponse) {
  return sections.map((s) => ({ title: s.dateISO, data: s.items }));
}
