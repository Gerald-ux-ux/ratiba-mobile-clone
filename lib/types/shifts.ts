export type ShiftStatus = "Ongoing" | "Upcoming";

export type DayType = "Full Day" | "Half Day";

export type ShiftItem = {
  id: string;
  dateISO: string; // yyyy-MM-dd
  title: string; // hospital/organization name
  branch: string;
  department: string;
  startTime: string; // e.g., 8:30am
  endTime: string; // e.g., 12:30pm
  duration: string; // e.g., 6h
  status?: ShiftStatus;
  dayType?: DayType;
  shiftMembersCount?: number; // number of other clinicians on the shift
};

export type ShiftSection = {
  dateISO: string; // yyyy-MM-dd
  items: ShiftItem[];
};

export type ShiftsResponse = ShiftSection[];

export interface ShiftMember {
  id: string;
  name: string;
  role: string;
  profileImage?: string;
}
