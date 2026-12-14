"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import contentData from "@/data/content.json";
import type { AboutVariant, ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const aboutContent: AboutVariant =
  typedContent.NexOilGas.sections.About.variants.NexOilGasAbout1;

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
              className={`about-word ${active ? "is-in" : ""}`}
              style={{ transitionDelay: `${(start + i * step).toFixed(2)}s` }}
            >
              {word}
            </span>{" "}
          </Fragment>
        ))}
    </>
  );
}

export default function About() {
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
      { threshold: 0.2 }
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
    description,
    ctaText,
    ctaHref,
    primaryImage,
    primaryImageAlt,
    secondaryImage,
    secondaryImageAlt,
  } = aboutContent;

  // Animation timeline (seconds)
  const H_STEP = 0.12;
  const eyebrowStart = 0.1;
  const line1Start = eyebrowStart + wordCount(eyebrow) * 0.08 + 0.1;
  const line2Start = line1Start + wordCount(headingLine1) * H_STEP + 0.06;
  const ruleStart = line2Start + wordCount(headingLine2) * H_STEP + 0.1;
  const descStart = ruleStart + 0.2;
  const D_STEP = 0.03;
  const ctaStart = descStart + wordCount(description) * D_STEP + 0.3;

  const reveal = (delay: number): CSSProperties => ({
    transitionDelay: `${delay.toFixed(2)}s`,
  });

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#9CD0FB] py-24 sm:py-28 lg:py-36"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
.about-word {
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
.about-word.is-in { opacity: 1; filter: blur(0); transform: none; }
@media (prefers-reduced-motion: reduce) {
  .about-word, .about-reveal, .about-rule {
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
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0)_40%,rgba(12,45,87,0.08)_100%)]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-20 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14">
        {/* Images */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-[500px] pb-12 sm:pb-16">
            {/* Small detail: ring + paper plane */}
            <div
              aria-hidden="true"
              className={`about-reveal group animate-float-slow absolute -top-4 right-0 z-20 hidden h-16 w-16 items-center justify-center transition-all duration-1000 ease-out sm:flex lg:-right-8 ${
                isVisible ? "opacity-100 blur-0" : "opacity-0 blur-md"
              }`}
              style={reveal(0.9)}
            >
              <span className="absolute inset-0 rounded-full border border-white/70 bg-white/20 backdrop-blur-sm transition-transform duration-500 ease-out group-hover:scale-110" />
              <span className="absolute inset-2 rounded-full border border-dashed border-[#0C2D57]/25 transition-transform duration-[1400ms] ease-out group-hover:rotate-90" />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="relative h-5 w-5 text-[#0C2D57] transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                <path
                  d="M21 3 3 10.5l7 2.5 2.5 7L21 3Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Primary photo */}
            <div
              className={`about-reveal transition-all duration-[1100ms] ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100 blur-0"
                  : "translate-y-10 opacity-0 blur-lg"
              }`}
              style={reveal(0.15)}
            >
              <div className="group relative z-0 w-[76%] -rotate-[4deg] rounded-[10px] bg-[#FAF6EE] p-2 shadow-[0_30px_70px_-20px_rgba(12,45,87,0.35)] transition-all duration-700 ease-out hover:-rotate-[2deg] hover:-translate-y-1 sm:p-2.5">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[5px]">
                  <Image
                    src={primaryImage}
                    alt={primaryImageAlt}
                    fill
                    sizes="(min-width: 1024px) 380px, 76vw"
                    className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                </div>
              </div>
            </div>

            {/* Secondary photo */}
            <div
              className={`about-reveal transition-all duration-[1100ms] ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100 blur-0"
                  : "translate-y-10 opacity-0 blur-lg"
              }`}
              style={reveal(0.45)}
            >
              <div className="group relative z-10 -mt-28 ml-auto w-[62%] rotate-[3deg] rounded-[10px] bg-[#FAF6EE] p-2 shadow-[0_30px_70px_-20px_rgba(12,45,87,0.4)] transition-all duration-700 ease-out hover:rotate-[1deg] hover:-translate-y-1 sm:-mt-36 sm:p-2.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[5px]">
                  <Image
                    src={secondaryImage}
                    alt={secondaryImageAlt}
                    fill
                    sizes="(min-width: 1024px) 320px, 62vw"
                    className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6 lg:pl-10">
          {/* Eyebrow with growing hairline */}
          <div className="group flex items-center gap-4">
            <span
              aria-hidden="true"
              className={`about-rule block h-px bg-[#11315B]/60 transition-all duration-[1100ms] ease-out group-hover:w-14 ${
                isVisible ? "w-10" : "w-0"
              }`}
              style={reveal(eyebrowStart)}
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

          <h2 className="mt-6 font-serif text-[42px] font-normal leading-[1.02] tracking-[-0.025em] sm:text-[54px] lg:text-[66px]">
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

          {/* Accent rule draws in */}
          <span
            aria-hidden="true"
            className={`about-rule mt-8 block h-px w-16 origin-left bg-[#F4B81D] transition-transform duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] ${
              isVisible ? "scale-x-100" : "scale-x-0"
            }`}
            style={reveal(ruleStart)}
          />

          <p className="mt-6 max-w-[500px] text-[16px] font-light leading-[1.75] text-[#1A3252] sm:text-[18px]">
            <BlurWords
              text={description}
              start={descStart}
              step={D_STEP}
              active={isVisible}
            />
          </p>

          <div
            className={`about-reveal mt-10 transition-all duration-1000 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100 blur-0"
                : "translate-y-4 opacity-0 blur-md"
            }`}
            style={reveal(ctaStart)}
          >
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-4 rounded-full bg-[#FDE047] py-2 pl-7 pr-2 text-[15px] font-medium tracking-[0.01em] text-[#171717] transition-all duration-300 ease-out hover:bg-[#FEF08A] hover:shadow-[0_10px_30px_rgba(253,224,71,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#9CD0FB] active:scale-[0.98]"
            >
              <span>{ctaText}</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] text-[#FDE047] transition-transform duration-300 ease-out group-hover:rotate-[-45deg]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}