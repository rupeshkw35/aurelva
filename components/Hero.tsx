"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { hero, site, slides } from "@/data/resort";
import BookingBar from "./BookingBar";
import styles from "./Hero.module.css";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];
  const copy = site.hero;
  function move(step: number) {
    setIndex((value) => (value + step + slides.length) % slides.length);
  }

  return (
    <section className={styles.hero} aria-label={hero.backgroundAlt}>
      <div
        className={styles.stage}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          start.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(event) => {
          if (!start.current) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.current.x;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(touch.clientY - start.current.y))
            move(dx < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        <div className={styles.photos}>
          {slides.map((item, i) => (
            <Image
              key={item.image}
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 760px) 110vw, (max-width: 1440px) 1100px, 80vw"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
              aria-hidden={i !== index}
              data-active={i === index}
            />
          ))}
        </div>
        <div className={styles.copy}>
          <div className="eyebrow ornament">{copy.location}</div>
          <div aria-live="polite" aria-atomic="true">
            <div key={index} className="rise">
              <h1 data-slide={index}>
                {slide.first} <em>{slide.last}</em>
              </h1>
              <p>{slide.sub}</p>
            </div>
          </div>
          <div className={styles.controls}>
            <button className={styles.arrow} aria-label={copy.previous} onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button className={styles.arrow} aria-label={copy.next} onClick={() => move(1)}>
              <ArrowRight />
            </button>
            <div
              className={styles.progress}
              data-current={String(index + 1).padStart(2, "0")}
              data-total={String(slides.length).padStart(2, "0")}
            >
              {slides.map((item, i) => (
                <button
                  key={item.image}
                  aria-label={`${copy.show} ${i + 1}`}
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <BookingBar />
      <a className={styles.scroll} href={hero.scrollTarget}>
        <ArrowDown size={17} />
        {copy.scroll}
      </a>
    </section>
  );
}
