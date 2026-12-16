import { booking } from "@/data/resort";

export type Stay = { checkIn: string; checkOut: string; adults: number; children: number };
export const emptyStay: Stay = { checkIn: "", checkOut: "", adults: 2, children: 0 };

export function dateKey(date: Date) {
  const pad = (number: number) => String(number).padStart(2, "0");
  return [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join("-");
}

export function isDate(value: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !isNaN(Date.parse(value)) &&
    dateKey(new Date(value + "T12:00:00")) === value
  );
}

export function nextDay(value: string) {
  const d = new Date(value + "T12:00:00");
  d.setDate(d.getDate() + 1);
  return dateKey(d);
}

export function displayDate(value: string) {
  return value
    ? new Date(value + "T12:00:00").toLocaleDateString(booking.locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : booking.select;
}

export function displayGuests({ adults, children }: Stay) {
  const parts = [`${adults} ${adults === 1 ? booking.adult : booking.adults}`];
  if (children) parts.push(`${children} ${children === 1 ? booking.child : booking.children}`);
  return parts.join(", ");
}
