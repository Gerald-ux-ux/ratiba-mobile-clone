import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
} 

export function getMonthName(month: number) {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return monthNames[month];
}

import { format } from 'date-fns';

export function getTodayInfo() {
  const today = new Date();
  return {
    dayName: format(today, "EEEE"), // e.g. "Monday"
    day: today.getDate(), 
  };
}
