"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CalendarDays, ChevronDown, Minus, Plus, UsersRound, X } from "lucide-react";
import { booking, nav } from "@/data/resort";
import Calendar from "./booking/Calendar";
import { dateKey, displayDate, displayGuests, emptyStay, nextDay, type Stay } from "./booking/dates";
import styles from "./booking/booking.module.css";

type Panel = "checkIn" | "checkOut" | "guests";
type Props = { initial?: Stay; room?: string; inline?: boolean };

export default function BookingBar({ initial = emptyStay, room, inline = false }: Props) {
  const [stay, setStay] = useState(initial);
  const [open, setOpen] = useState<Panel | null>(null);
  const [today, setToday] = useState("");
  const bar = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "nearest" });
    function dismiss(event: Event) {
      if (!bar.current?.contains(event.target as Node)) setOpen(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        bar.current?.querySelector<HTMLButtonElement>("[aria-expanded=true]")?.focus();
        setOpen(null);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function show(panel: Panel | null) {
    setToday(dateKey(new Date()));
    setOpen(panel);
  }

  function pick(value: string) {
    if (open === "checkIn") {
      setStay({ ...stay, checkIn: value, checkOut: stay.checkOut > value ? stay.checkOut : "" });
      show("checkOut");
    } else {
      setStay({ ...stay, checkOut: value });
      show(null);
    }
  }

  function search() {
    if (stay.checkIn < dateKey(new Date())) return show("checkIn");
    if (stay.checkOut <= stay.checkIn) return show("checkOut");
    const params = new URLSearchParams({
      checkIn: stay.checkIn,
      checkOut: stay.checkOut,
      adults: String(stay.adults),
      children: String(stay.children),
    });
    if (room) params.set("room", room);
    setOpen(null);
    router.push(`/booking?${params}#results`);
  }

  const fields = ["checkIn", "checkOut", "guests"] as const;
  return (
    <div className={styles.bar} data-inline={inline} ref={bar}>
      {fields.map((field) => (
        <div key={field} className={styles.field}>
          <button
            className={styles.trigger}
            aria-label={`${booking[field]} ${field === "guests" ? displayGuests(stay) : displayDate(stay[field])}`}
            aria-expanded={open === field}
            onClick={() =>
              show(open === field ? null : field === "checkOut" && !stay.checkIn ? "checkIn" : field)
            }
          >
            {field === "guests" ? <UsersRound /> : <CalendarDays />}
            <span>
              <small>{booking[field]}</small>
              {field === "guests" ? displayGuests(stay) : displayDate(stay[field])}
            </span>
            <ChevronDown size={16} />
          </button>
          {open === field && (
            <div
              ref={panel}
              tabIndex={-1}
              className={styles.panel}
              role="group"
              aria-label={booking[field]}
            >
              <div className={styles.heading}>
                {booking[field]}
                <button aria-label={nav.close} onClick={() => setOpen(null)}>
                  <X size={18} />
                </button>
              </div>
              {field === "guests" ? (
                <>
                  {(["adults", "children"] as const).map((key) => (
                    <div key={key} className={styles.count}>
                      <div>
                        {booking[key]}
                        {key === "children" && <small>{booking.age}</small>}
                      </div>
                      <button
                        aria-label={`${booking.remove} ${booking[key]}`}
                        disabled={stay[key] <= (key === "adults" ? 1 : 0)}
                        onClick={() => setStay({ ...stay, [key]: stay[key] - 1 })}
                      >
                        <Minus size={15} />
                      </button>
                      <span aria-live="polite">{stay[key]}</span>
                      <button
                        aria-label={`${booking.add} ${booking[key]}`}
                        disabled={
                          stay[key] >= (key === "adults" ? booking.maxAdults : booking.maxChildren)
                        }
                        onClick={() => setStay({ ...stay, [key]: stay[key] + 1 })}
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  ))}
                  <button className="button" onClick={() => setOpen(null)}>
                    {booking.done}
                  </button>
                </>
              ) : (
                <Calendar
                  value={stay[field]}
                  min={field === "checkOut" ? nextDay(stay.checkIn) : today}
                  onPick={pick}
                />
              )}
            </div>
          )}
        </div>
      ))}
      <button className={`button ${styles.submit}`} onClick={search}>
        {booking.search}
        <ArrowRight size={21} />
      </button>
    </div>
  );
}
