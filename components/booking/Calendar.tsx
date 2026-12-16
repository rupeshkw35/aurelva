"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { booking } from "@/data/resort";
import { dateKey } from "./dates";
import styles from "./booking.module.css";

const weekdays = Array.from({ length: 7 }, (_, day) =>
  new Date(2023, 0, day + 1).toLocaleDateString(booking.locale, { weekday: "short" }),
);

type Props = {
  min: string;
  value: string;
  onPick: (value: string) => void;
};

export default function Calendar({ min, value, onPick }: Props) {
  const [month, setMonth] = useState(() => new Date((value || min) + "T12:00:00"));
  const year = month.getFullYear();
  const number = month.getMonth();
  const start = new Date(year, number, 1).getDay();
  const length = new Date(year, number + 1, 0).getDate();
  const change = (direction: number) => setMonth(new Date(year, number + direction, 1));

  return (
    <>
      <div className={styles.month}>
        <button
          aria-label={booking.prevMonth}
          disabled={dateKey(new Date(year, number, 1)) <= min}
          onClick={() => change(-1)}
        >
          <ChevronLeft size={18} />
        </button>
        <span aria-live="polite">
          {month.toLocaleDateString(booking.locale, { month: "long", year: "numeric" })}
        </span>
        <button aria-label={booking.nextMonth} onClick={() => change(1)}>
          <ChevronRight size={18} />
        </button>
      </div>
      <div className={styles.days}>
        {weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
        {Array.from({ length }, (_, i) => {
          const day = new Date(year, number, i + 1);
          const key = dateKey(day);
          return (
            <button
              key={key}
              style={i === 0 ? { gridColumnStart: start + 1 } : undefined}
              aria-label={day.toLocaleDateString(booking.locale, { dateStyle: "long" })}
              disabled={key < min}
              aria-pressed={key === value}
              onClick={() => onPick(key)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </>
  );
}
