"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import Image from "next/image";
import Link from "next/link";
import contentData from "@/data/content.json";
import type {
  ContentData,
  FooterVariant,
  SocialIconName,
} from "@/data/type";

const typedContent = contentData as ContentData;
const footerContent: FooterVariant =
  typedContent.NexOilGas.sections.Footer.variants.NexOilGasFooter1;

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
              className={`foot-word ${active ? "is-in" : ""}`}
              style={{ transitionDelay: `${(start + i * step).toFixed(2)}s` }}
            >
              {word}
            </span>{" "}
          </Fragment>
        ))}
    </>
  );
}

function SocialIcon({ name }: { name: SocialIconName }) {
  switch (name) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle
            cx="12"
            cy="12"
            r="4"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <path
            d="M17 2h-3a5 5 0 0 0-5 5v3H6v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <rect
            x="2.5"
            y="5"
            width="19"
            height="14"
            rx="4.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10 9.5 15.5 12 10 14.5V9.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

const birds = [
  { x: "6%", y: "10%", w: 28, r: -8, o: 0.22, dur: 10, delay: 0 },
  { x: "13%", y: "16%", w: 18, r: -4, o: 0.16, dur: 12, delay: 1.4 },
  { x: "80%", y: "9%", w: 32, r: 8, o: 0.24, dur: 11, delay: 0.6 },
  { x: "88%", y: "16%", w: 20, r: 5, o: 0.16, dur: 13, delay: 2.2 },
  { x: "56%", y: "7%", w: 16, r: 4, o: 0.15, dur: 10, delay: 1 },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const target = footerRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const {
    logo,
    logoAlt,
    tagline,
    email,
    phone,
    social,
    columns,
    cta,
    bottomBar,
  } = footerContent;

  const headingStart = 0.1;
  const ctaStart = headingStart + wordCount(cta.heading) * 0.1 + 0.2;
  const gridStart = ctaStart + 0.35;
  const bottomStart = gridStart + 0.5;

  const delay = (s: number): CSSProperties => ({
    transitionDelay: `${s.toFixed(2)}s`,
  });

  const revealCls = (on: boolean) =>
    `foot-reveal transition-all duration-[1100ms] ease-out ${
      on ? "translate-y-0 opacity-100 blur-0" : "translate-y-8 opacity-0 blur-lg"
    }`;

  return (
    <footer
      ref={footerRef}
      className="relative isolate overflow-hidden border-t border-[#0C2D57]/10 bg-[linear-gradient(180deg,#EAF4FE_0%,#F7FBFF_45%,#FFFFFF_100%)] pt-20 pb-8 text-[#0C2D57] sm:pt-24 sm:pb-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-36 h-[440px] w-[440px] rounded-full bg-[#9CD0FB]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-28 h-[380px] w-[380px] rounded-full bg-[#FDE047]/20 blur-3xl"
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[1] transition-opacity duration-[1800ms] ease-out ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {birds.map((b, i) => (
          <span
            key={i}
            className="foot-bird hidden sm:block"
            style={
              {
                left: b.x,
                top: b.y,
                width: b.w,
                "--r": `${b.r}deg`,
                "--dur": `${b.dur}s`,
                "--delay": `${b.delay}s`,
              } as CSSProperties
            }
          >
            <svg
              viewBox="0 0 40 20"
              fill="none"
              className="w-full text-[#0C2D57]"
              style={{ opacity: b.o }}
            >
              <path
                d="M2 14C8 4 15 4 20 12C25 4 32 4 38 14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="max-w-[720px] font-serif text-[38px] font-medium leading-[1.06] tracking-[-0.025em] text-[#0C2D57] sm:text-[50px] lg:text-[60px]">
            <BlurWords
              text={cta.heading}
              start={headingStart}
              step={0.1}
              active={isVisible}
            />
          </h2>

          <div
            className={`${revealCls(isVisible)} flex flex-col items-start gap-4 lg:items-end`}
            style={delay(ctaStart)}
          >
            <Link
              href={cta.buttonHref}
              className="group inline-flex items-center gap-3.5 rounded-full bg-[#FDE047] py-2.5 pl-6 pr-2.5 text-[15px] font-medium tracking-[0.01em] text-[#171717] shadow-[0_8px_24px_rgba(12,45,87,0.1)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#FEF08A] hover:shadow-[0_12px_30px_rgba(253,224,71,0.45)] active:scale-[0.98]"
            >
              <span>{cta.buttonText}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0C2D57] text-white transition-transform duration-300 ease-out group-hover:rotate-[-45deg]">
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

            <Link
              href={cta.linkHref}
              className="group relative inline-block text-[14px] font-medium text-[#1E3A5F] transition-colors duration-300 hover:text-[#0C2D57]"
            >
              {cta.linkText}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[1.5px] w-full origin-left scale-x-50 bg-[#F4B81D] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-x-100"
              />
            </Link>
          </div>
        </div>

        <span
          aria-hidden="true"
          className={`foot-reveal mt-12 block h-px w-full origin-left bg-gradient-to-r from-[#0C2D57]/25 via-[#0C2D57]/10 to-transparent transition-transform duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] sm:mt-14 ${
            isVisible ? "scale-x-100" : "scale-x-0"
          }`}
          style={delay(ctaStart)}
        />

        <div
          className={`${revealCls(isVisible)} mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10`}
          style={delay(gridStart)}
        >
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block transition-opacity duration-300 hover:opacity-85"
            >
              <Image
                src={logo}
                alt={logoAlt}
                width={220}
                height={56}
                className="h-11 w-auto object-contain invert hue-rotate-180"
              />
            </Link>

            <p className="mt-4 max-w-[300px] font-serif text-[17px] italic leading-relaxed text-[#1E3A5F]">
              {tagline}
            </p>

            <div className="mt-4 flex flex-col gap-1.5 text-[14px] text-[#1E3A5F]">
              <a
                href={`mailto:${email}`}
                className="transition-colors duration-200 hover:text-[#0C2D57]"
              >
                {email}
              </a>
              <a
                href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                className="transition-colors duration-200 hover:text-[#0C2D57]"
              >
                {phone}
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0C2D57]/15 bg-white text-[#0C2D57] shadow-[0_4px_12px_rgba(12,45,87,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#F4B81D] hover:bg-[#FDE047] hover:text-[#171717] hover:shadow-[0_10px_24px_rgba(253,224,71,0.38)]"
                >
                  <SocialIcon name={item.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-10 lg:col-span-8 lg:justify-end lg:gap-x-24">
            {columns.map((column) => (
              <div key={column.title} className="min-w-[140px]">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="block h-[1.5px] w-6 bg-[#F4B81D]"
                  />
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#11315B]">
                    {column.title}
                  </h3>
                </div>

                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="group relative inline-block text-[15px] font-normal text-[#1E3A5F] transition-all duration-300 ease-out hover:translate-x-1 hover:text-[#0C2D57]"
                      >
                        {link.name}
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#F4B81D] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-x-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`${revealCls(isVisible)} mt-14 flex flex-col items-start justify-between gap-5 border-t border-[#0C2D57]/10 pt-7 sm:flex-row sm:items-center`}
          style={delay(bottomStart)}
        >
          <p className="text-[13.5px] text-[#475569]">{bottomBar.copyright}</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {bottomBar.links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[13.5px] text-[#1E3A5F] transition-colors duration-300 hover:text-[#0C2D57]"
              >
                {link.name}
              </Link>
            ))}

            <button
              type="button"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0C2D57]/20 bg-white text-[#0C2D57] shadow-[0_4px_12px_rgba(12,45,87,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#F4B81D] hover:bg-[#FDE047] hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D57] active:scale-95"
            >
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path
                  d="M10 16.5V3.5m0 0L5 8.5m5-5 5 5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
