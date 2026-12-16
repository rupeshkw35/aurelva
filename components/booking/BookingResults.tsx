"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { booking, header, hero, nav, offers, roomList } from "@/data/resort";
import BookingBar from "../BookingBar";
import { EnquiryForm } from "../Contact";
import { dateKey, displayGuests, displayDate, isDate, type Stay } from "./dates";

const price = new Intl.NumberFormat(booking.locale, {
  style: "currency",
  currency: booking.currency,
  maximumFractionDigits: 0,
});

function Results({ stay, preferred }: { stay: Stay; preferred?: string }) {
  const [selected, setSelected] = useState("");
  const nights = (Date.parse(stay.checkOut) - Date.parse(stay.checkIn)) / 86400000;
  const discount = nights >= offers.minimumNights;
  const choices = roomList
    .filter((room) => parseInt(room.guests) >= stay.adults + stay.children)
    .sort((a, b) => Number(b.slug === preferred) - Number(a.slug === preferred));
  const found = choices.find((room) => room.slug === selected);
  const total = (rate: string) =>
    price.format(
      Number(rate.replace(/[^0-9.]/g, "")) * nights * (discount ? 1 - offers.percent / 100 : 1),
    );
  const dates = [displayDate(stay.checkIn), displayDate(stay.checkOut)].join(" – ");
  const length = `${nights} ${nights === 1 ? booking.night : booking.nights}`;
  const party = displayGuests(stay);
  const intro = !nights || nights < 1;
  return (
    <>
      <BookingBar inline initial={stay} room={preferred} />
      <section id="results" className="wrap space results">
        <div className="center-copy">
          <h2>{intro ? nav.plan : choices.length ? booking.results : booking.empty}</h2>
          {intro ? (
            <>
              {preferred && <p>{roomList.find((room) => room.slug === preferred)?.title}</p>}
              <p>{booking.choose}</p>
              <Link className="text-link" href="/offers">
                {nav.offers}
                <ArrowRight size={18} />
              </Link>
            </>
          ) : (
            <p>
              {dates} · {party} · {length}
            </p>
          )}
          <p>{booking.note}</p>
          {!intro && discount && choices.length > 0 && (
            <p>
              {booking.discount} · −{offers.percent}%
            </p>
          )}
        </div>
        {!intro &&
          !found &&
          choices.map((room) => (
            <article className="choice" key={room.slug}>
              <div className="picture">
                <Image fill sizes="(max-width:760px) 90vw, 25vw" src={room.image} alt={room.imageAlt} />
              </div>
              <div>
                <h3>
                  <Link href={room.href}>{room.title}</Link>
                </h3>
                <p className="facts">
                  <span>{room.size}</span>
                  <span>{room.guests}</span>
                  <span>{room.pricePerNight}</span>
                </p>
                <p>{room.view}</p>
              </div>
              <div>
                <small>{booking.total}</small>
                <h3>{total(room.pricePerNight)}</h3>
                <button
                  className="button"
                  onClick={() => {
                    setSelected(room.slug);
                    document.getElementById("results")?.scrollIntoView();
                  }}
                >
                  {booking.selectRoom}
                  <ArrowRight size={18} />
                </button>
              </div>
            </article>
          ))}
        {found && (
          <div className="split request">
            <div>
              <div className="eyebrow">{booking.total}</div>
              <h2>{found.title}</h2>
              <p>{total(found.pricePerNight)}</p>
              <button className="text-link" onClick={() => setSelected("")}>
                {booking.change}
                <ArrowRight size={18} />
              </button>
            </div>
            <EnquiryForm
              summary={[
                found.title,
                dates,
                party,
                length,
                booking.total,
                total(found.pricePerNight),
              ].join("\n")}
            />
          </div>
        )}
        <div className="center-copy">
          <p>{booking.more}</p>
          <Link href={header.buttonHref} className="text-link">
            {hero.quickContactLabel}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default function BookingResults() {
  const params = useSearchParams();
  const adults = Number(params.get("adults"));
  const children = Number(params.get("children"));
  const checkIn = params.get("checkIn") ?? "";
  const checkOut = params.get("checkOut") ?? "";
  const preferred = roomList.find((room) => room.slug === params.get("room"));
  const valid =
    isDate(checkIn) && isDate(checkOut) && checkOut > checkIn && checkIn >= dateKey(new Date());
  const stay = {
    adults: Number.isInteger(adults) && adults > 0 && adults <= booking.maxAdults ? adults : 2,
    children:
      Number.isInteger(children) && children >= 0 && children <= booking.maxChildren ? children : 0,
    checkIn: valid ? checkIn : "",
    checkOut: valid ? checkOut : "",
  };
  return <Results key={params.toString()} stay={stay} preferred={preferred?.slug} />;
}
