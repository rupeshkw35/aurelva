"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import contentData from "@/data/content.json";
import type { ContentData, ReviewsVariant } from "@/data/type";

const typedContent = contentData as ContentData;
const reviewsContent: ReviewsVariant =
  typedContent.NexOilGas.sections.Reviews.variants.NexOilGasReviews1;

type ReviewItem = ReviewsVariant["items"][number];

const defaultIndex = Math.max(
  0,
  reviewsContent.items.findIndex((item) => item.featured)
);

const wordCount = (text: string) => text.trim().split(/\s+/).length;

/** Words that blur-reveal one after another once `active` is true (scroll entrance). */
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
              className={`rev-word ${active ? "is-in" : ""}`}
              style={{ transitionDelay: `${(start + i * step).toFixed(2)}s` }}
            >
              {word}
            </span>{" "}
          </Fragment>
        ))}
    </>
  );
}

/** Words that blur in whenever their parent becomes `.rev-active`. */
function SwapWords({ text, step = 0.022 }: { text: string; step?: number }) {
  return (
    <>
      {text
        .trim()
        .split(/\s+/)
        .map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span
              className="rev-swap-word"
              style={{ animationDelay: `${(0.1 + i * step).toFixed(3)}s` }}
            >
              {word}
            </span>{" "}
          </Fragment>
        ))}
    </>
  );
}

/* ---------- Theme icons ---------- */
function QuoteIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M9.5 6.5H6a1.5 1.5 0 0 0-1.5 1.5v3.5A1.5 1.5 0 0 0 6 13h2.5v1.5a3 3 0 0 1-3 3M19.5 6.5H16a1.5 1.5 0 0 0-1.5 1.5v3.5A1.5 1.5 0 0 0 16 13h2.5v1.5a3 3 0 0 1-3 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarRow({ count }: { count: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg
          key={idx}
          aria-hidden="true"
          viewBox="0 0 20 20"
          className={`h-[15px] w-[15px] ${
            idx < count ? "fill-[#F4B81D]" : "fill-[#0C2D57]/15"
          }`}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 0 0 .95.69h4.17c.969 0 1.371 1.24.588 1.81l-3.374 2.451a1 1 0 0 0-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.374-2.451a1 1 0 0 0-1.176 0l-3.374 2.451c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 0 0-.364-1.118L2.055 9.394c-.783-.57-.38-1.81.588-1.81h4.17a1 1 0 0 0 .95-.69l1.286-3.967Z" />
        </svg>
      ))}
    </div>
  );
}

/* ---------- Card bodies ---------- */
function CenterBody({ item }: { item: ReviewItem }) {
  return (
    <div className="flex h-full min-h-[320px] flex-col justify-between p-7 sm:min-h-[380px] sm:p-10">
      <div>
        <div className="flex items-center justify-between gap-4">
          <StarRow count={item.rating} />
          <QuoteIcon className="h-8 w-8 text-[#F4B81D]" />
        </div>
        <p className="mt-6 font-serif text-[19px] font-normal leading-[1.55] tracking-[-0.005em] text-[#0C2D57] sm:text-[22px]">
          <SwapWords text={item.quote} />
        </p>
      </div>

      <div className="mt-8 flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0C2D57] to-[#1D4E89] font-serif text-[15px] font-medium text-[#FAF6EE] ring-2 ring-[#F4B81D]/50 ring-offset-2 ring-offset-white">
          {item.initials}
        </div>
        <div>
          <p className="font-serif text-[17px] font-medium text-[#0C2D57]">
            {item.author}
          </p>
          <p className="text-[12.5px] font-light text-[#64748B]">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

function SideBody({ item }: { item: ReviewItem }) {
  return (
    <div className="flex h-full min-h-[280px] flex-col justify-between p-7">
      <div>
        <div className="flex items-center justify-between gap-3">
          <StarRow count={item.rating} />
          <QuoteIcon className="h-6 w-6 text-[#F4B81D]/70 transition-colors duration-500 group-hover:text-[#F4B81D]" />
        </div>
        <p className="mt-5 line-clamp-6 font-serif text-[16px] font-normal leading-[1.6] text-[#0C2D57]/90 sm:text-[17px]">
          {item.quote}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF3FC] font-serif text-[14px] font-medium text-[#0C2D57] ring-1 ring-[#0C2D57]/15 transition-colors duration-500 group-hover:bg-[#0C2D57] group-hover:text-[#FAF6EE]">
          {item.initials}
        </div>
        <div>
          <p className="font-serif text-[16px] font-medium text-[#0C2D57]">
            {item.author}
          </p>
          <p className="text-[12.5px] font-light text-[#64748B]">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Reviews() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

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
    headingLine1,
    headingLine2,
    sideText,
    featuredImage,
    featuredImageAlt,
    prevLabel,
    nextLabel,
    items,
  } = reviewsContent;

  const total = items.length;
  const leftIndex = (activeIndex - 1 + total) % total;
  const rightIndex = (activeIndex + 1) % total;
  const slots = [
    { slot: "left", index: leftIndex, isCenter: false },
    { slot: "center", index: activeIndex, isCenter: true },
    { slot: "right", index: rightIndex, isCenter: false },
  ];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  // Animation timeline (seconds)
  const H_STEP = 0.12;
  const eyebrowStart = 0.1;
  const line1Start = eyebrowStart + wordCount(eyebrow) * 0.08 + 0.1;
  const line2Start = line1Start + wordCount(headingLine1) * H_STEP + 0.05;
  const sideStart = line1Start + 0.25;
  const headerEnd = Math.max(
    line2Start + wordCount(headingLine2) * H_STEP,
    sideStart + wordCount(sideText) * 0.03
  );
  const slotsStart = headerEnd + 0.1;
  const controlsStart = slotsStart + 0.6;

  const delay = (s: number): CSSProperties => ({
    transitionDelay: `${s.toFixed(2)}s`,
  });

  const revealCls = (on: boolean) =>
    `rev-reveal transition-all duration-[1100ms] ease-out ${
      on ? "translate-y-0 opacity-100 blur-0" : "translate-y-10 opacity-0 blur-lg"
    }`;

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#D9EDFE] py-24 sm:py-28 lg:py-32"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
.rev-word {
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
.rev-word.is-in { opacity: 1; filter: blur(0); transform: none; }

/* Review swap: runs each time a review becomes .rev-active */
@keyframes rev-swap-in {
  0%   { opacity: 0; filter: blur(12px); transform: translateY(12px); }
  100% { opacity: 1; filter: blur(0); transform: none; }
}
@keyframes rev-swap-word-in {
  0%   { opacity: 0; filter: blur(10px); transform: translateY(0.35em); }
  100% { opacity: 1; filter: blur(0); transform: none; }
}
.rev-swap {
  animation: rev-swap-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.rev-swap-word { display: inline-block; }
.rev-active .rev-swap-word {
  opacity: 0;
  animation: rev-swap-word-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@media (prefers-reduced-motion: reduce) {
  .rev-word, .rev-reveal {
    transition: none !important;
    opacity: 1 !important;
    filter: none !important;
    transform: none !important;
  }
  .rev-swap, .rev-active .rev-swap-word {
    animation: none !important;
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-white/35 to-white/75"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="group flex items-center gap-4">
              <span
                aria-hidden="true"
                className={`rev-reveal block h-px bg-[#11315B]/60 transition-all duration-[1100ms] ease-out group-hover:w-14 ${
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

            <h2 className="mt-5 font-serif text-[40px] font-normal leading-[1.03] tracking-[-0.025em] sm:text-[52px] lg:text-[60px]">
              <span className="block text-[#0C2D57]">
                <BlurWords
                  text={headingLine1}
                  start={line1Start}
                  step={H_STEP}
                  active={isVisible}
                />
              </span>
              <span className="block italic text-[#F4B81D]">
                <BlurWords
                  text={headingLine2}
                  start={line2Start}
                  step={H_STEP}
                  active={isVisible}
                />
              </span>
            </h2>
          </div>

          {/* Side note with drawing accent line */}
          <div className="relative pl-6 lg:max-w-[380px] lg:pb-2">
            <span
              aria-hidden="true"
              className={`rev-reveal absolute inset-y-0 left-0 w-[2px] origin-top bg-[#F4B81D] transition-transform duration-[1200ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
                isVisible ? "scale-y-100" : "scale-y-0"
              }`}
              style={delay(sideStart)}
            />
            <p className="text-[15px] font-light leading-[1.7] text-[#1E3A5F] sm:text-[16px]">
              <BlurWords
                text={sideText}
                start={sideStart}
                step={0.03}
                active={isVisible}
              />
            </p>
          </div>
        </div>

        {/* Reviews — every card keeps a fixed size: all reviews are stacked in
            the same grid cell (only the active one is visible), so the card
            is always as tall as the longest review and never resizes. */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {slots.map(({ slot, index, isCenter }, position) => (
            <div
              key={slot}
              className={`${revealCls(isVisible)} ${
                isCenter ? "lg:col-span-6" : "lg:col-span-3"
              }`}
              style={delay(slotsStart + position * 0.14)}
              aria-live={isCenter ? "polite" : undefined}
            >
              {isCenter ? (
                <article className="relative h-full overflow-hidden rounded-[20px] bg-white shadow-[0_34px_70px_-28px_rgba(12,45,87,0.4)]">
                  {/* Portrait */}
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[56%]">
                    <Image
                      src={featuredImage}
                      alt={featuredImageAlt}
                      fill
                      sizes="(min-width: 1024px) 32vw, 100vw"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent"
                    />
                  </div>

                  {/* Stacked reviews */}
                  <div className="relative z-10 grid h-full lg:max-w-[76%]">
                    {items.map((it, i) => (
                      <div
                        key={it.id}
                        aria-hidden={i !== index}
                        className={`col-start-1 row-start-1 ${
                          i === index ? "rev-active rev-swap" : "invisible"
                        }`}
                      >
                        <CenterBody item={it} />
                      </div>
                    ))}
                  </div>
                </article>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative block h-full w-full rounded-[20px] bg-white/80 text-left shadow-[0_22px_50px_-26px_rgba(12,45,87,0.35)] outline-none backdrop-blur-md transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_30px_60px_-26px_rgba(12,45,87,0.45)] focus-visible:ring-2 focus-visible:ring-[#0C2D57]"
                >
                  {/* Stacked reviews */}
                  <div className="grid h-full">
                    {items.map((it, i) => (
                      <div
                        key={it.id}
                        aria-hidden={i !== index}
                        className={`col-start-1 row-start-1 ${
                          i === index ? "rev-active rev-swap" : "invisible"
                        }`}
                      >
                        <SideBody item={it} />
                      </div>
                    ))}
                  </div>

                  {/* Hover underline */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-7 bottom-0 h-px origin-left scale-x-0 bg-[#F4B81D] transition-transform duration-[800ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-x-100"
                  />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Controls */}
        <div
          className={`${revealCls(isVisible)} mt-12 flex items-center justify-center gap-6`}
          style={delay(controlsStart)}
        >
          <button
            type="button"
            aria-label={prevLabel}
            onClick={handlePrev}
            className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0C2D57]/35 text-[#0C2D57] transition-all duration-300 ease-out hover:border-[#0C2D57] hover:bg-[#0C2D57] hover:text-[#FAF6EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#D9EDFE] active:scale-95"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-x-0.5"
            >
              <path
                d="M15.833 10H4.167m0 0L9.167 5m-5 5 5 5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Counter + progress */}
          <div className="flex w-[120px] flex-col items-center gap-2">
            <p className="text-[12px] font-medium tracking-[0.22em] text-[#11315B]">
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="mx-2 text-[#11315B]/40">/</span>
              <span className="text-[#11315B]/60">
                {String(total).padStart(2, "0")}
              </span>
            </p>
            <span className="relative block h-px w-full bg-[#0C2D57]/15">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 bg-[#F4B81D] transition-[width] duration-[700ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
                style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
              />
            </span>
          </div>

          <button
            type="button"
            aria-label={nextLabel}
            onClick={handleNext}
            className="group inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE047] text-[#171717] shadow-[0_8px_20px_rgba(253,224,71,0.4)] transition-all duration-300 ease-out hover:bg-[#FEF08A] hover:shadow-[0_10px_26px_rgba(253,224,71,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#D9EDFE] active:scale-95"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
            >
              <path
                d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}