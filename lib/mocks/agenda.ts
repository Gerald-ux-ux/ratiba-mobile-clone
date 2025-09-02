import { ShiftSection } from "@/lib/types/shifts";
import { MarkedDates } from "react-native-calendars/src/types";

const today = new Date().toISOString().split("T")[0];
const pastDate = getPastDate(0);
const futureDates = getFutureDates(12);
const dates = [pastDate, today].concat(futureDates);

console.log(dates);

function getFutureDates(numberOfDays: number) {
  const array: string[] = [];
  for (let index = 1; index <= numberOfDays; index++) {
    let d = Date.now();
    if (index > 8) {
      // set dates on the next month
      const newMonth = new Date(d).getMonth() + 1;
      d = new Date(d).setMonth(newMonth);
    }
    const date = new Date(d + 864e5 * index); // 864e5 == 86400000 == 24*60*60*1000
    const dateString = date.toISOString().split("T")[0];
    array.push(dateString);
  }
  return array;
}
function getPastDate(numberOfDays: number) {
  return new Date(Date.now() - 864e5 * numberOfDays)
    .toISOString()
    .split("T")[0];
}

export const agendaItems = [
  {
    title: "2025-08-06",
    data: [
      {
        duration: "6h",
        title: "Nairobi Hospital",
        branch: "Upperhill",
        department: "Surgery",
        startTime: "8:30am",
        endTime: "12:30pm",
      },
      {
        duration: "1h",
        title: "Medi Clinic",
        branch: "Westlands",
        department: "Antinatal",
        startTime: "10:00am",
        endTime: "11:00am",
      },
    ],
  },
  {
    title: "2025-08-07",
    data: [
      {
        duration: "6h",
        title: "Nairobi Hospital",
        branch: "Upperhill",
        department: "Surgery",
        startTime: "8:30am",
        endTime: "12:30pm",
      },
      {
        hour: "9am",
        duration: "1h",
        title: "Medi Clinic",
        branch: "Westlands",
        department: "Antinatal",
        startTime: "8:30am",
        endTime: "12:30pm",
      },
      {
        hour: "9am",
        duration: "1h",
        title: "Nairobi Hospital",
        branch: "Upperhill",
        department: "Surgery",
        startTime: "8:30am",
        endTime: "12:30pm",
      },
      {
        hour: "9am",
        duration: "1h",
        title: "Medi Clinic",
        branch: "Westlands",
        department: "Antinatal",
        startTime: "8:30am",
        endTime: "12:30pm",
      },
    ],
  },
];

export function getMarkedDates() {
  const marked: MarkedDates = {};

  agendaItems.forEach((item) => {
    // NOTE: only mark dates with data
    if (item.data && item.data.length > 0) {
      marked[item.title] = { marked: true };
    } else {
      marked[item.title] = { disabled: true };
    }
  });
  return marked;
}

// New mock shaped for UI consumption
const todayISO = new Date().toISOString().split("T")[0];
const tomorrowISO = new Date(Date.now() + 86400000).toISOString().split("T")[0];

function simpleId() {
  return Math.random().toString(36).slice(2, 10);
}

export const shiftSectionsMock: ShiftSection[] = [
  {
    dateISO: todayISO,
    items: [
      {
        id: simpleId(),
        dateISO: todayISO,
        title: "Nairobi Hospital",
        branch: "Upperhill",
        department: "Surgery",
        startTime: "8:30am",
        endTime: "12:30pm",
        duration: "6h",
        status: "Ongoing",
        dayType: "Half Day",
        shiftMembersCount: 12,
      },
      {
        id: simpleId(),
        dateISO: todayISO,
        title: "Medi Clinic",
        branch: "Westlands",
        department: "Antenatal",
        startTime: "10:00am",
        endTime: "11:00am",
        duration: "1h",
        status: "Upcoming",
        dayType: "Full Day",
        shiftMembersCount: 8,
      },
    ],
  },
  {
    dateISO: tomorrowISO,
    items: [
      {
        id: simpleId(),
        dateISO: tomorrowISO,
        title: "Nairobi Hospital",
        branch: "Upperhill",
        department: "Surgery",
        startTime: "8:30am",
        endTime: "12:30pm",
        duration: "6h",
        status: "Upcoming",
        dayType: "Full Day",
        shiftMembersCount: 12,
      },
      {
        id: simpleId(),
        dateISO: tomorrowISO,
        title: "Medi Clinic",
        branch: "Westlands",
        department: "Antenatal",
        startTime: "2:00pm",
        endTime: "5:00pm",
        duration: "3h",
        status: "Upcoming",
        dayType: "Half Day",
        shiftMembersCount: 6,
      },
      {
        id: simpleId(),
        dateISO: tomorrowISO,
        title: "Nairobi Hospital",
        branch: "Upperhill",
        department: "Surgery",
        startTime: "6:00pm",
        endTime: "10:00pm",
        duration: "4h",
        status: "Upcoming",
        dayType: "Full Day",
        shiftMembersCount: 9,
      },
    ],
  },
];
