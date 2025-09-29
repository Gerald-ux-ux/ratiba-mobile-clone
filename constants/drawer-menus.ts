import DayViewIcon from "@/components/icons/DayViewIcon";
import MonthViewIcon from "@/components/icons/MonthViewIcon";
import MyRecordsIcon from "@/components/icons/RecordsIcon";
import RejectedIcon from "@/components/icons/RejectedIcon";
import SwappedIcon from "@/components/icons/SwappedIcon";
import TimeIcon from "@/components/icons/TimeIcon";
import { NoSymbolIcon } from "react-native-heroicons/outline";

export const baseMenuItems = [
  {
    label: "My records",
    icon: MyRecordsIcon,
    route: "/(profile)/records",
  },
  {
    label: "Swapped shifts",
    icon: SwappedIcon,
    route: "/(shifts)/swapped-shifts",
  },
  {
    label: "Rejected shifts",
    icon: NoSymbolIcon,
    route: "/(shifts)/rejected-shifts",
  },
];

export const baseShiftsMenuItems = [
  ...baseMenuItems.filter((item) => item.label !== "Rejected shifts"),
  {
    label: "Pending",
    icon: TimeIcon,
    route: "/(shifts)/pending-shifts",
  },
  {
    label: "Rejected",
    icon: RejectedIcon,
    route: "/(shifts)/rejected-shifts",
  },
];
export const shiftsMenuItems = [
  {
    label: "Day view",
    icon: DayViewIcon,
    action: () => console.log("Day view pressed"),
  },
  {
    label: "Month view",
    icon: MonthViewIcon,
    action: () => console.log("Month view pressed"),
  },
];
