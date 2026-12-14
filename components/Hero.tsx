import Image from "next/image";
import Link from "next/link";
import contentData from "@/data/content.json";
import type { ContentData, HeroVariant } from "@/data/type";

const typedContent = contentData as ContentData;
const heroContent: HeroVariant =
  typedContent.NexOilGas.sections.Hero.variants.NexOilGasHero1;

export default function Hero() {
  const {
    backgroundImage,
    backgroundAlt,
    headingLine1,
    headingLine2,
    subtitle,
    ctaText,
    ctaHref,
    scrollLabel,
    scrollTarget,
    quickContactHref,
    quickContactLabel,
  } = heroContent;

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#1D70D8]">
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        priority
        quality={95}
        className="object-cover object-center scale-[1.01]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A3573]/30 via-transparent to-[#0A2540]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B3C82]/25 via-transparent to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center px-6 pt-28 pb-16 sm:px-10 lg:px-14">
        <div className="max-w-2xl">
          <h1 className="animate-hero-title font-serif text-[54px] font-medium leading-[0.98] tracking-[-0.02em] text-[#FAF6EE] drop-shadow-[0_4px_24px_rgba(9,35,78,0.22)] sm:text-[72px] md:text-[84px] lg:text-[92px]">
            <span className="block">{headingLine1}</span>
            <span className="block italic">{headingLine2}</span>
          </h1>

          <span
            aria-hidden="true"
            className="animate-hero-subtitle mt-6 block h-[1.5px] w-11 bg-[#FDE047]"
          />

          <p className="animate-hero-subtitle mt-4 text-[17px] font-normal tracking-[0.005em] text-white/95 drop-shadow-[0_2px_12px_rgba(9,35,78,0.25)] sm:text-[19px] md:text-[20px]">
            {subtitle}
          </p>

          <div className="animate-hero-cta mt-7 sm:mt-8">
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-3.5 rounded-full bg-[#FDE047] py-2.5 pl-6 pr-3 text-[14.5px] font-medium tracking-[0.01em] text-[#171717] shadow-[0_8px_24px_rgba(0,0,0,0.14)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#FEF08A] hover:shadow-[0_12px_30px_rgba(253,224,71,0.42)] active:translate-y-0 sm:py-3 sm:pl-7 sm:pr-3.5 sm:text-[15px]"
            >
              <span>{ctaText}</span>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#171717] text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5"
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
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] items-center justify-between px-6 pb-7 sm:px-10 sm:pb-9 lg:px-14">
        <a
          href={scrollTarget}
          className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-white/85 transition-colors duration-200 hover:text-white"
        >
          <span
            aria-hidden="true"
            className="block h-[1px] w-7 bg-white/75 transition-all duration-300 group-hover:w-9 group-hover:bg-white"
          />
          <span>{scrollLabel}</span>
        </a>

        <a
          href={quickContactHref}
          aria-label={quickContactLabel}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/20 hover:shadow-[0_6px_18px_rgba(0,0,0,0.18)]"
        >
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
            <path
              d="M17.5 2.5 9.167 10.833M17.5 2.5l-5 15-3.333-6.667L2.5 7.5l15-5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
