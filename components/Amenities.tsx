"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import contentData from "@/data/content.json";
import type { AmenitiesVariant, ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const amenitiesContent: AmenitiesVariant =
  typedContent.NexOilGas.sections.Amenities.variants.NexOilGasAmenities1;

const wordCount = (text: string) => text.trim().split(/\s+/).length;

/** Words that blur-reveal one after another once `active` is true. */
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
              className={`amen-word ${active ? "is-in" : ""}`}
              style={{ transitionDelay: `${(start + i * step).toFixed(2)}s` }}
            >
              {word}
            </span>{" "}
          </Fragment>
        ))}
    </>
  );
}

/* ---------- Theme icons: thin 1.5 strokes, rounded caps ---------- */
type IconProps = { className?: string };
const base = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const PoolIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M8 14V6a2 2 0 0 1 4 0M14 14V6a2 2 0 0 1 4 0M8 9.5h6M8 12h6" />
    <path d="M3 17c1.5 0 1.5-1.2 3-1.2S7.5 17 9 17s1.5-1.2 3-1.2S13.5 17 15 17s1.5-1.2 3-1.2S19.5 17 21 17M3 20.5c1.5 0 1.5-1.2 3-1.2s1.5 1.2 3 1.2 1.5-1.2 3-1.2 1.5 1.2 3 1.2 1.5-1.2 3-1.2 1.5 1.2 3 1.2" />
  </svg>
);
const SpaIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M12 20c-4 0-7-3-7-7 4 0 7 3 7 7Zm0 0c4 0 7-3 7-7-4 0-7 3-7 7Zm0 0c-2-3-2-8 0-12 2 4 2 9 0 12Z" />
  </svg>
);
const GymIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M6.5 7.5v9M17.5 7.5v9M3.5 10v4M20.5 10v4M6.5 12h11" />
  </svg>
);
const DiningIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v5M9 3v5M17 21V3c-2 1-3.5 3.5-3.5 7 0 1.6 1.2 2.6 3.5 3" />
  </svg>
);
const DrinkIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M5 4h14l-7 8-7-8ZM12 12v8M8.5 20h7" />
  </svg>
);
const WifiIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M3 9.5a14 14 0 0 1 18 0M6 13a9.5 9.5 0 0 1 12 0M9 16.5a5 5 0 0 1 6 0" />
    <circle cx="12" cy="20" r="0.8" fill="currentColor" />
  </svg>
);
const CarIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M5 16v-4l1.7-4.3a2 2 0 0 1 1.9-1.3h6.8a2 2 0 0 1 1.9 1.3L19 12v4M3.5 16h17M7.5 19v-3M16.5 19v-3M8 12.5h.01M16 12.5h.01" />
  </svg>
);
const SparkIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
  </svg>
);

/** Picks a matching theme icon from the item's slug/title; falls back to a spark. */
function pickIcon(key: string): (p: IconProps) => React.JSX.Element {
  const k = key.toLowerCase();
  if (/pool|swim|water|beach|lake/.test(k)) return PoolIcon;
  if (/spa|wellness|massage|yoga|relax/.test(k)) return SpaIcon;
  if (/gym|fitness|sport|workout|training/.test(k)) return GymIcon;
  if (/dining|restaurant|food|kitchen|cuisine|breakfast|buffet|cafe/.test(k))
    return DiningIcon;
  if (/bar|lounge|drink|cocktail|coffee|tea/.test(k)) return DrinkIcon;
  if (/wifi|wi-fi|internet|business|work|conference|meeting/.test(k))
    return WifiIcon;
  if (/park|transport|shuttle|airport|car|taxi|transfer/.test(k)) return CarIcon;
  return SparkIcon;
}

function ArrowButton({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#FDE047] text-[#171717] transition-[transform,background-color,box-shadow] duration-500 ease-out group-hover:rotate-[-45deg] group-hover:bg-[#FEF08A] group-hover:shadow-[0_8px_22px_rgba(253,224,71,0.5)] ${
        size === "md" ? "h-10 w-10" : "h-8 w-8"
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
  );
}

function IconChip({ Icon }: { Icon: (p: IconProps) => React.JSX.Element }) {
  return (
    <span
      aria-hidden="true"
      className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 text-[#FDE047] backdrop-blur-md transition-all duration-500 ease-out group-hover:scale-110 group-hover:border-white/70 group-hover:bg-white/25"
    >
      <Icon className="h-[19px] w-[19px]" />
    </span>
  );
}

export default function Amenities() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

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
    eyebrow,
    headingLine1,
    headingLine2,
    sideTitle,
    sideDescription,
    featured,
    items,
  } = amenitiesContent;

  // Animation timeline (seconds)
  const H_STEP = 0.12;
  const eyebrowStart = 0.1;
  const line1Start = eyebrowStart + wordCount(eyebrow) * 0.08 + 0.1;
  const line2Start = line1Start + wordCount(headingLine1) * H_STEP + 0.05;
  const sideStart = line1Start + 0.2;
  const sideDescStart = sideStart + wordCount(sideTitle) * 0.08 + 0.1;
  const headerEnd = Math.max(
    line2Start + wordCount(headingLine2) * H_STEP,
    sideDescStart + wordCount(sideDescription) * 0.03
  );
  const cardsStart = headerEnd + 0.1;

  const delay = (s: number): CSSProperties => ({
    transitionDelay: `${s.toFixed(2)}s`,
  });

  const revealCls = (on: boolean) =>
    `amen-reveal transition-all duration-[1100ms] ease-out ${
      on ? "translate-y-0 opacity-100 blur-0" : "translate-y-10 opacity-0 blur-lg"
    }`;

  const FeaturedIcon = pickIcon(`${featured.title}`);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F4FAFF_100%)] py-24 sm:py-28 lg:py-32"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
.amen-word {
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
.amen-word.is-in { opacity: 1; filter: blur(0); transform: none; }
@media (prefers-reduced-motion: reduce) {
  .amen-word, .amen-reveal {
    transition: none !important;
    opacity: 1 !important;
    filter: none !important;
    transform: none !important;
  }
}`,
        }}
      />

      {/* Soft sky glow (matches the site's blue theme) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#9CD0FB]/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="group flex items-center gap-4">
              <span
                aria-hidden="true"
                className={`amen-reveal block h-px bg-[#11315B]/60 transition-all duration-[1100ms] ease-out group-hover:w-14 ${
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
          <div className="relative pl-6 lg:max-w-[420px] lg:pb-1">
            <span
              aria-hidden="true"
              className={`amen-reveal absolute inset-y-0 left-0 w-[2px] origin-top bg-[#F4B81D] transition-transform duration-[1200ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
                isVisible ? "scale-y-100" : "scale-y-0"
              }`}
              style={delay(sideStart)}
            />
            <h3 className="font-serif text-[20px] font-normal text-[#0C2D57] sm:text-[22px]">
              <BlurWords
                text={sideTitle}
                start={sideStart}
                step={0.08}
                active={isVisible}
              />
            </h3>
            <p className="mt-2 text-[14px] font-light leading-[1.65] text-[#475569] sm:text-[15px]">
              <BlurWords
                text={sideDescription}
                start={sideDescStart}
                step={0.03}
                active={isVisible}
              />
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Featured */}
          <div className="lg:col-span-5">
            <div
              className={`${revealCls(isVisible)} h-full`}
              style={delay(cardsStart)}
            >
              <Link
                href={featured.href}
                className="group flex h-full flex-col outline-none"
              >
                <div className="relative aspect-[4/3] w-full flex-1 transform-gpu overflow-hidden rounded-[18px] shadow-[0_30px_60px_-24px_rgba(12,45,87,0.4)] lg:aspect-auto lg:min-h-[440px]">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,27,58,0.25)_0%,rgba(7,27,58,0)_35%,rgba(7,27,58,0.1)_100%)]"
                  />
                  <IconChip Icon={FeaturedIcon} />
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-[26px] font-normal leading-tight tracking-[-0.01em] text-[#0C2D57] transition-colors duration-300 group-hover:text-[#16427A] sm:text-[30px]">
                      {featured.title}
                    </h3>
                    <p className="mt-2 max-w-[420px] text-[14px] font-light leading-[1.65] text-[#475569] sm:text-[15px]">
                      {featured.description}
                    </p>
                  </div>
                  <ArrowButton />
                </div>
              </Link>
            </div>
          </div>

          {/* Items */}
          <div className="grid grid-cols-1 gap-x-7 gap-y-9 sm:grid-cols-2 lg:col-span-7">
            {items.map((item, index) => {
              const Icon = pickIcon(`${item.slug} ${item.title}`);

              return (
                <div
                  key={item.slug}
                  className={revealCls(isVisible)}
                  style={delay(cardsStart + 0.12 + index * 0.1)}
                >
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col outline-none"
                  >
                    <div className="relative aspect-[16/10] w-full transform-gpu overflow-hidden rounded-[14px] shadow-[0_22px_48px_-22px_rgba(12,45,87,0.35)]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 48vw, 100vw"
                        className="object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,27,58,0.22)_0%,rgba(7,27,58,0)_40%)]"
                      />
                      <IconChip Icon={Icon} />
                    </div>

                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-serif text-[20px] font-normal leading-tight tracking-[-0.01em] text-[#0C2D57] transition-colors duration-300 group-hover:text-[#16427A] sm:text-[22px]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] font-light leading-[1.6] text-[#475569] sm:text-[14px]">
                          {item.description}
                        </p>
                      </div>
                      <ArrowButton size="sm" />
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}