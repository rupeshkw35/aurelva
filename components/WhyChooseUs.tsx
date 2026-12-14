"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import contentData from "@/data/content.json";
import type {
  ContentData,
  WhyChooseUsIconName,
  WhyChooseUsVariant,
} from "@/data/type";

const typedContent = contentData as ContentData;
const whyChooseUsContent: WhyChooseUsVariant =
  typedContent.NexOilGas.sections.WhyChooseUs.variants.NexOilGasWhyChooseUs1;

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
              className={`why-word ${active ? "is-in" : ""}`}
              style={{ transitionDelay: `${(start + i * step).toFixed(2)}s` }}
            >
              {word}
            </span>{" "}
          </Fragment>
        ))}
    </>
  );
}

/**
 * Theme icons: main strokes use currentColor (navy, turns cream on hover),
 * accents stay brand yellow.
 */
function FeatureIcon({ name }: { name: WhyChooseUsIconName }) {
  const common = {
    "aria-hidden": true,
    viewBox: "0 0 48 48",
    fill: "none",
    className:
      "h-9 w-9 text-[#0C2D57] transition-colors duration-500 ease-out group-hover:text-[#FAF6EE]",
  } as const;

  switch (name) {
    case "hospitality":
      return (
        <svg {...common}>
          <path
            d="M24 17.5C24 17.5 18.5 14 18.5 10.2C18.5 8.2 20.1 6.7 22 6.7C23.1 6.7 24 7.3 24 7.3C24 7.3 24.9 6.7 26 6.7C27.9 6.7 29.5 8.2 29.5 10.2C29.5 14 24 17.5 24 17.5Z"
            stroke="#F4B81D"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 25.5L14.5 19.5C16.2 17.8 18.8 17.8 20.5 19.3L23.5 22C24.5 22.9 26 22.9 27 22L28.5 20.5C30.2 18.8 32.8 18.8 34.5 20.5L39.5 25.5L34.5 31.5L28 36.5C26.5 37.6 24.5 37.6 23 36.5L13.5 29.5L8.5 25.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 32.5L21 29.5M21 35L24.5 32M24.5 37L27.5 34.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "location":
      return (
        <svg {...common}>
          <circle cx="30.5" cy="15.5" r="4.5" stroke="#F4B81D" strokeWidth="1.6" />
          <path
            d="M30.5 7.5V9M30.5 22V23.5M38.5 15.5H37M24 15.5H22.5M36.2 9.8L35.1 10.9M25.9 20.1L24.8 21.2M36.2 21.2L35.1 20.1M25.9 10.9L24.8 9.8"
            stroke="#F4B81D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M7 29.5C11 29.5 14 23 19.5 23C24 23 26.5 27.5 31 27.5C34.5 27.5 36.5 29.5 41 29.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 35C11.5 33.5 14 33.5 16.5 35C19 36.5 21.5 36.5 24 35C26.5 33.5 29 33.5 31.5 35C34 36.5 36.5 36.5 39 35"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M12 39.5C14.2 38.3 16.5 38.3 18.8 39.5C21 40.7 23.3 40.7 25.5 39.5C27.8 38.3 30 38.3 32.2 39.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "design":
      return (
        <svg {...common}>
          <path
            d="M11 39V21C11 13.82 16.82 8 24 8C31.18 8 37 13.82 37 21V39H11Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 39V22C15.5 17.3 19.3 13.5 24 13.5C28.7 13.5 32.5 17.3 32.5 22V39"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M21 27.5H27L28 31.5C28.4 33.5 26.8 35.5 24.8 35.5H23.2C21.2 35.5 19.6 33.5 20 31.5L21 27.5Z"
            fill="#F4B81D"
          />
          <path
            d="M21.5 25.5H26.5"
            stroke="#F4B81D"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "experiences":
      return (
        <svg {...common}>
          <path
            d="M24 10L13 30H24V10Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M26.5 13L35.5 30H26.5V13Z"
            fill="#F4B81D"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M10 34H38L34.5 38.5H13.5L10 34Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8 42C10.8 40.5 13.5 40.5 16.3 42C19 43.5 21.8 43.5 24.5 42C27.2 40.5 30 40.5 32.7 42C35.5 43.5 38.2 43.5 41 42"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function WhyChooseUs() {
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
    sideDescription,
    image,
    imageAlt,
    items,
  } = whyChooseUsContent;

  // Animation timeline (seconds)
  const H_STEP = 0.12;
  const eyebrowStart = 0.1;
  const line1Start = eyebrowStart + wordCount(eyebrow) * 0.08 + 0.1;
  const line2Start = line1Start + wordCount(headingLine1) * H_STEP + 0.05;
  const sideStart = line1Start + 0.25;
  const headerEnd = Math.max(
    line2Start + wordCount(headingLine2) * H_STEP,
    sideStart + wordCount(sideDescription) * 0.03
  );
  const bodyStart = headerEnd + 0.1;

  const delay = (s: number): CSSProperties => ({
    transitionDelay: `${s.toFixed(2)}s`,
  });

  const revealCls = (on: boolean) =>
    `why-reveal transition-all duration-[1100ms] ease-out ${
      on ? "translate-y-0 opacity-100 blur-0" : "translate-y-10 opacity-0 blur-lg"
    }`;

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#F4FAFF_0%,#FFFFFF_55%)] py-24 sm:py-28 lg:py-32"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
.why-word {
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
.why-word.is-in { opacity: 1; filter: blur(0); transform: none; }
@media (prefers-reduced-motion: reduce) {
  .why-word, .why-reveal {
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
        className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-[#9CD0FB]/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="group flex items-center gap-4">
              <span
                aria-hidden="true"
                className={`why-reveal block h-px bg-[#11315B]/60 transition-all duration-[1100ms] ease-out group-hover:w-14 ${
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
              className={`why-reveal absolute inset-y-0 left-0 w-[2px] origin-top bg-[#F4B81D] transition-transform duration-[1200ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
                isVisible ? "scale-y-100" : "scale-y-0"
              }`}
              style={delay(sideStart)}
            />
            <p className="text-[15px] font-light leading-[1.7] text-[#334155] sm:text-[16px]">
              <BlurWords
                text={sideDescription}
                start={sideStart}
                step={0.03}
                active={isVisible}
              />
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image with offset outline frame */}
          <div className="lg:col-span-6">
            <div
              className={`${revealCls(isVisible)} h-full`}
              style={delay(bodyStart)}
            >
              <div className="group relative h-full pb-3 pr-3">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 rounded-[20px] border border-[#F4B81D]/60 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-5 group-hover:translate-y-5"
                />
                <div className="relative aspect-[16/10] h-full transform-gpu overflow-hidden rounded-[18px] shadow-[0_30px_60px_-24px_rgba(12,45,87,0.4)] lg:aspect-auto lg:min-h-[420px]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,27,58,0.2)_0%,rgba(7,27,58,0)_40%,rgba(7,27,58,0.18)_100%)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-col justify-between lg:col-span-6">
            {items.map((item, index) => (
              <div
                key={item.title}
                className={`${revealCls(isVisible)} ${
                  index < items.length - 1 ? "border-b border-[#0C2D57]/10" : ""
                }`}
                style={delay(bodyStart + 0.15 + index * 0.12)}
              >
                <div className="group relative flex items-center gap-5 py-6 first:pt-1 last:pb-1 sm:gap-6">
                  {/* Icon chip: fills navy on hover */}
                  <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border border-[#0C2D57]/15 bg-white shadow-[0_10px_26px_-12px_rgba(12,45,87,0.3)] transition-all duration-500 ease-out group-hover:scale-105 group-hover:border-[#0C2D57] group-hover:bg-[#0C2D57]">
                    <FeatureIcon name={item.icon} />
                  </div>

                  <div className="min-w-0 flex-1 transition-transform duration-500 ease-out group-hover:translate-x-1">
                    <h3 className="font-serif text-[21px] font-normal leading-snug tracking-[-0.01em] text-[#0C2D57] sm:text-[24px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[14px] font-light leading-[1.65] text-[#475569] sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden self-start pt-1 text-[11px] font-medium tracking-[0.2em] text-[#11315B]/40 transition-colors duration-500 group-hover:text-[#F4B81D] sm:block"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Hover underline */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-px w-0 bg-[#F4B81D] transition-all duration-[800ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}