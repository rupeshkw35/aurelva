"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import contentData from "@/data/content.json";
import type { ContentData, RoomsVariant } from "@/data/type";

const typedContent = contentData as ContentData;
const roomsContent: RoomsVariant =
  typedContent.NexOilGas.sections.Rooms.variants.NexOilGasRooms1;

const defaultActiveSlug =
  roomsContent.items.find((item) => item.featured)?.slug ??
  roomsContent.items[0]?.slug ??
  "";

const wordCount = (text: string) => text.trim().split(/\s+/).length;
function BlurWords({
  text,
  start,
  step,
  active,
}: {
  text: string;
  start: number;
  step: number;
  active: boolean;
}) {
  return (
    <>
      {text
        .trim()
        .split(/\s+/)
        .map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span
              className={`rooms-word ${active ? "is-in" : ""}`}
              style={{ transitionDelay: `${(start + i * step).toFixed(2)}s` }}
            >
              {word}
            </span>{" "}
          </Fragment>
        ))}
    </>
  );
}

/* Theme icons — thin 1.5 strokes, rounded caps */
function GuestsIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="9" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M3.5 19c.5-3.2 2.8-5 5.5-5s5 1.8 5.5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.4c1.7.6 2.7 2.1 3 4.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AreaIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M4 9.5h5.5V4M20 14.5h-5.5V20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Rooms() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string>(defaultActiveSlug);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const {
    backgroundImage,
    backgroundAlt,
    eyebrow,
    headingPart1,
    headingPart2,
    tagline,
    items,
  } = roomsContent;

  // Animation timeline (seconds)
  const H_STEP = 0.12;
  const eyebrowStart = 0.1;
  const part1Start = eyebrowStart + wordCount(eyebrow) * 0.08 + 0.1;
  const part2Start = part1Start + wordCount(headingPart1) * H_STEP + 0.04;
  const taglineStart = part2Start + wordCount(headingPart2) * H_STEP + 0.05;
  const cardsStart = taglineStart + wordCount(tagline) * 0.05 + 0.1;

  const delay = (s: number): CSSProperties => ({
    transitionDelay: `${s.toFixed(2)}s`,
  });

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#D9EDFE] py-24 sm:py-28 lg:py-32"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
.rooms-word {
  display: inline-block;
  opacity: 0;
  filter: blur(16px);
  transform: translateY(0.4em) scale(1.05);
  transition:
    opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    filter 1.1s cubic-bezier(0.22, 1, 0.36, 1),
    transform 1.1s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform, filter, opacity;
}
.rooms-word.is-in { opacity: 1; filter: blur(0); transform: none; }
@media (prefers-reduced-motion: reduce) {
  .rooms-word, .rooms-reveal {
    transition: none !important;
    opacity: 1 !important;
    filter: none !important;
    transform: none !important;
  }
}`,
        }}
      />

      {/* Background */}
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        sizes="100vw"
        quality={85}
        className="object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-white/30 to-white/65"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="group flex items-center gap-4">
              <span
                aria-hidden="true"
                className={`rooms-reveal block h-px bg-[#11315B]/60 transition-all duration-[1100ms] ease-out group-hover:w-14 ${
                  isVisible ? "w-10" : "w-0"
                }`}
                style={delay(eyebrowStart)}
              />
              <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#11315B] sm:text-[13px]">
                <BlurWords
                  text={eyebrow}
                  start={eyebrowStart}
                  step={0.08}
                  active={isVisible}
                />
              </p>
            </div>

            <h2 className="mt-5 font-serif text-[40px] font-normal leading-[1.04] tracking-[-0.025em] sm:text-[52px] lg:text-[60px]">
              <span className="text-[#0C2D57]">
                <BlurWords
                  text={headingPart1}
                  start={part1Start}
                  step={H_STEP}
                  active={isVisible}
                />
              </span>
              <span className="italic text-[#F4B81D]">
                <BlurWords
                  text={headingPart2}
                  start={part2Start}
                  step={H_STEP}
                  active={isVisible}
                />
              </span>
            </h2>
          </div>

          <p className="max-w-[320px] font-serif text-[18px] italic leading-snug text-[#0C2D57]/85 sm:text-[20px] md:pb-2 md:text-right">
            <BlurWords
              text={tagline}
              start={taglineStart}
              step={0.05}
              active={isVisible}
            />
          </p>
        </div>

        {/* Accent rule */}
        <span
          aria-hidden="true"
          className={`rooms-reveal mt-8 block h-px w-full origin-left bg-gradient-to-r from-[#0C2D57]/30 via-[#0C2D57]/10 to-transparent transition-transform duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
            isVisible ? "scale-x-100" : "scale-x-0"
          }`}
          style={delay(taglineStart)}
        />

        {/* Cards */}
        <div
          onMouseLeave={() => setActiveSlug(defaultActiveSlug)}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:flex-row lg:gap-4"
        >
          {items.map((room, index) => {
            const isActive = activeSlug === room.slug;

            return (
              /* Outer: handles width only (no delay). Inner: handles the reveal. */
              <div
                key={room.slug}
                className={`min-w-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? "lg:flex-[2.35]" : "lg:flex-1"
                }`}
              >
                <div
                  className={`rooms-reveal transition-all duration-[1100ms] ease-out ${
                    isVisible
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-10 opacity-0 blur-lg"
                  }`}
                  style={delay(cardsStart + index * 0.12)}
                >
                <Link
                  href={room.href}
                  onMouseEnter={() => setActiveSlug(room.slug)}
                  onFocus={() => setActiveSlug(room.slug)}
                  className="group relative block h-[380px] overflow-hidden rounded-[16px] shadow-[0_28px_60px_-24px_rgba(12,45,87,0.45)] outline-none ring-offset-2 ring-offset-[#D9EDFE] transition-shadow duration-500 focus-visible:ring-2 focus-visible:ring-[#0C2D57] sm:h-[420px] lg:h-[480px] xl:h-[520px]"
                >
                  <Image
                    src={room.image}
                    alt={room.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw"
                    className={`object-cover object-center transition-all duration-[900ms] ease-out ${
                      isActive
                        ? "scale-[1.04] lg:brightness-100"
                        : "scale-100 group-hover:scale-105 lg:brightness-[0.88]"
                    }`}
                  />

                  {/* Theme-tinted gradient */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,27,58,0.28)_0%,rgba(7,27,58,0)_30%,rgba(7,27,58,0.82)_100%)]"
                  />

                  {/* Index chip */}
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-5 inline-flex h-8 items-center rounded-full border border-white/35 bg-white/10 px-3 text-[11px] font-medium tracking-[0.18em] text-[#FAF6EE] backdrop-blur-md transition-colors duration-300 group-hover:border-white/60 group-hover:bg-white/20 sm:left-6 sm:top-6"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Info */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div className="min-w-0">
                      <h3
                        className={`font-serif font-normal leading-[1.08] tracking-[-0.01em] text-[#FAF6EE] transition-all duration-500 ease-out ${
                          isActive
                            ? "text-[28px] sm:text-[32px] lg:text-[36px]"
                            : "text-[22px] sm:text-[24px] lg:text-[24px]"
                        }`}
                      >
                        {room.title}
                      </h3>

                      <div
                        className={`grid transition-all duration-500 ease-out ${
                          isActive
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0"
                        }`}
                      >
                        <div className="min-h-0 overflow-hidden">
                      <p className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-3 text-[13px] font-light text-white/90 sm:text-[14px]">
                        <span className="inline-flex items-center gap-2">
                          <GuestsIcon className="h-[18px] w-[18px] text-[#FDE047]" />
                          {room.guests}
                        </span>
                        <span
                          aria-hidden="true"
                          className="hidden h-3 w-px bg-white/30 sm:block"
                        />
                        <span className="inline-flex items-center gap-2">
                          <AreaIcon className="h-[18px] w-[18px] text-[#FDE047]" />
                          {room.size}
                        </span>
                      </p>
                        </div>
                      </div>
                    </div>

                    {/* Arrow button — matches CTA language */}
                    <span
                      aria-hidden="true"
                      className={`flex shrink-0 items-center justify-center rounded-full transition-all duration-500 ease-out ${
                        isActive
                          ? "h-12 w-12 bg-[#FDE047] text-[#171717] shadow-[0_10px_28px_rgba(253,224,71,0.4)] group-hover:rotate-[-45deg]"
                          : "h-10 w-10 border border-white/40 bg-white/5 text-white group-hover:border-[#FDE047] group-hover:bg-[#FDE047] group-hover:text-[#171717]"
                      }`}
                    >
                      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                        <path
                          d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}