"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import contentData from "@/data/content.json";
import type { ContentData, FAQVariant } from "@/data/type";

const typedContent = contentData as ContentData;
const faqContent: FAQVariant =
  typedContent.NexOilGas.sections.FAQ.variants.NexOilGasFAQ1;

const defaultOpenId =
  faqContent.items.find((item) => item.defaultOpen)?.id ??
  faqContent.items[0]?.id ??
  null;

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
              className={`faq-word ${active ? "is-in" : ""}`}
              style={{ transitionDelay: `${(start + i * step).toFixed(2)}s` }}
            >
              {word}
            </span>{" "}
          </Fragment>
        ))}
    </>
  );
}

/* ---------- Theme icons ---------- */
function HelpChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3.5V15h-.5A2.5 2.5 0 0 1 5 12.5v-6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M10 8.7a2 2 0 1 1 2.8 1.8c-.6.3-.8.7-.8 1.2M12 13.2h.01"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FAQ() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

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
    description,
    ctaText,
    ctaHref,
    image,
    imageAlt,
    items,
  } = faqContent;

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // Animation timeline (seconds)
  const H_STEP = 0.12;
  const eyebrowStart = 0.1;
  const line1Start = eyebrowStart + wordCount(eyebrow) * 0.08 + 0.1;
  const line2Start = line1Start + wordCount(headingLine1) * H_STEP + 0.05;
  const descStart = line2Start + wordCount(headingLine2) * H_STEP + 0.1;
  const ctaStart = descStart + wordCount(description) * 0.03 + 0.25;
  const imageStart = ctaStart + 0.2;
  const itemsStart = line1Start + 0.2;

  const delay = (s: number): CSSProperties => ({
    transitionDelay: `${s.toFixed(2)}s`,
  });

  const revealCls = (on: boolean) =>
    `faq-reveal transition-all duration-[1100ms] ease-out ${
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
.faq-word {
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
.faq-word.is-in { opacity: 1; filter: blur(0); transform: none; }
@media (prefers-reduced-motion: reduce) {
  .faq-word, .faq-reveal {
    transition: none !important;
    opacity: 1 !important;
    filter: none !important;
    transform: none !important;
  }
  .faq-acc, .faq-acc * { transition: none !important; }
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-white/40 to-white/75"
      />

      <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
        {/* Left: intro */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="group flex items-center gap-4">
            <span
              aria-hidden="true"
              className={`faq-reveal block h-px bg-[#11315B]/60 transition-all duration-[1100ms] ease-out group-hover:w-14 ${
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

          <p className="mt-6 max-w-[380px] text-[15px] font-light leading-[1.75] text-[#1E3A5F] sm:text-[16px]">
            <BlurWords
              text={description}
              start={descStart}
              step={0.03}
              active={isVisible}
            />
          </p>

          <div
            className={`${revealCls(isVisible)} mt-8`}
            style={delay(ctaStart)}
          >
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-4 rounded-full bg-[#FDE047] py-2 pl-7 pr-2 text-[15px] font-medium tracking-[0.01em] text-[#171717] transition-all duration-300 ease-out hover:bg-[#FEF08A] hover:shadow-[0_10px_30px_rgba(253,224,71,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#D9EDFE] active:scale-[0.98]"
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

          {/* Image with offset outline frame + icon chip */}
          <div
            className={`${revealCls(isVisible)} mt-10 max-w-[440px]`}
            style={delay(imageStart)}
          >
            <div className="group relative pb-3 pr-3">
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-[20px] border border-[#F4B81D]/60 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-5 group-hover:translate-y-5"
              />
              <div className="relative aspect-[16/10] w-full transform-gpu overflow-hidden rounded-[18px] shadow-[0_30px_60px_-24px_rgba(12,45,87,0.4)]">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,27,58,0.22)_0%,rgba(7,27,58,0)_40%)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 text-[#FDE047] backdrop-blur-md transition-all duration-500 ease-out group-hover:scale-110 group-hover:border-white/70 group-hover:bg-white/25"
                >
                  <HelpChatIcon className="h-[19px] w-[19px]" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: accordion */}
        <div className="faq-acc flex flex-col gap-3 lg:col-span-7">
          {items.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={revealCls(isVisible)}
                style={delay(itemsStart + index * 0.1)}
              >
                <div
                  className={`group relative overflow-hidden rounded-[18px] border transition-[background-color,box-shadow,border-color] duration-500 ease-out ${
                    isOpen
                      ? "border-transparent bg-white shadow-[0_28px_56px_-28px_rgba(12,45,87,0.4)]"
                      : "border-[#0C2D57]/10 bg-white/55 backdrop-blur-sm hover:border-[#0C2D57]/20 hover:bg-white/80"
                  }`}
                >
                  {/* Active accent line */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-5 left-0 top-5 w-[2px] origin-center bg-[#F4B81D] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      isOpen ? "scale-y-100" : "scale-y-0"
                    }`}
                  />

                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0C2D57] sm:px-7 sm:py-6"
                  >
                    <span
                      aria-hidden="true"
                      className={`hidden w-7 shrink-0 text-[11px] font-medium tracking-[0.2em] transition-colors duration-500 sm:block ${
                        isOpen ? "text-[#F4B81D]" : "text-[#11315B]/40"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="flex-1 font-serif text-[19px] font-normal leading-snug tracking-[-0.01em] text-[#0C2D57] sm:text-[22px]">
                      {item.question}
                    </span>

                    {/* Plus → minus chip */}
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out ${
                        isOpen
                          ? "rotate-180 border-[#FDE047] bg-[#FDE047] text-[#171717] shadow-[0_8px_22px_rgba(253,224,71,0.45)]"
                          : "border-[#0C2D57]/30 text-[#0C2D57] group-hover:border-[#0C2D57] group-hover:bg-[#0C2D57] group-hover:text-[#FAF6EE]"
                      }`}
                    >
                      <span className="relative block h-4 w-4">
                        <span className="absolute left-0 top-1/2 h-[1.75px] w-full -translate-y-1/2 rounded-full bg-current" />
                        <span
                          className={`absolute left-1/2 top-0 h-full w-[1.75px] -translate-x-1/2 rounded-full bg-current transition-transform duration-500 ease-out ${
                            isOpen ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </span>
                  </button>

                  {/* Answer — smooth height + blur-in */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-[600ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className={`px-5 pb-6 pr-16 text-[14.5px] font-light leading-[1.75] text-[#334155] transition-[opacity,filter,transform] duration-[700ms] ease-out sm:px-7 sm:pl-[4.5rem] sm:text-[15.5px] ${
                          isOpen
                            ? "translate-y-0 opacity-100 blur-0 delay-150"
                            : "translate-y-2 opacity-0 blur-sm"
                        }`}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}