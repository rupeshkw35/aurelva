import Image from "next/image";
import Link from "next/link";
import type { ServiceItem } from "@/data/type";

export default function ServiceDetail({ service }: { service: ServiceItem }) {
  const { category, title, image, imageAlt, details } = service;

  return (
    <section className="relative overflow-hidden bg-[#FDFDFD] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <Link
          href="/services"
          className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#0C2D57] transition-colors duration-200 hover:text-[#1D4E89]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4 text-[#F4B81D] transition-transform duration-300 ease-out group-hover:-translate-x-1"
          >
            <path
              d="M15.833 10H4.167m0 0 5-5m-5 5 5 5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{details.backText}</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] shadow-[0_20px_50px_rgba(12,45,87,0.12)]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 62vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div>
              <h2 className="font-serif text-[32px] font-medium leading-tight text-[#0C2D57] sm:text-[38px]">
                {details.subtitle}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
                {details.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-[14px] bg-white p-6 shadow-[0_12px_32px_rgba(12,45,87,0.06)] ring-1 ring-[#0C2D57]/5">
                <h3 className="font-serif text-[22px] font-medium text-[#0C2D57]">
                  {details.highlightsTitle}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-2 block h-[2px] w-8 bg-[#F4B81D]"
                />
                <ul className="mt-4 space-y-3">
                  {details.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-[#334155]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F4B81D]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[14px] bg-white p-6 shadow-[0_12px_32px_rgba(12,45,87,0.06)] ring-1 ring-[#0C2D57]/5">
                <h3 className="font-serif text-[22px] font-medium text-[#0C2D57]">
                  {details.inclusionsTitle}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-2 block h-[2px] w-8 bg-[#F4B81D]"
                />
                <ul className="mt-4 space-y-3">
                  {details.inclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[#334155]"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0C2D57]"
                      >
                        <path
                          d="M5 10.5 8.5 14 15 6.5"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="rounded-[16px] bg-white p-7 shadow-[0_20px_50px_rgba(12,45,87,0.09)] ring-1 ring-[#0C2D57]/5 lg:sticky lg:top-28 lg:col-span-4">
            <span className="inline-block rounded-full bg-[#EAF4FE] px-3.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0C2D57]">
              {category}
            </span>

            <h3 className="mt-4 font-serif text-[26px] font-medium leading-snug text-[#0C2D57]">
              {title}
            </h3>

            <div className="mt-6 space-y-4 border-t border-b border-[#E2E8F0] py-5">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
                  Duration
                </p>
                <p className="mt-1 text-[15px] font-medium text-[#0C2D57]">
                  {details.duration}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
                  Availability
                </p>
                <p className="mt-1 text-[15px] font-medium text-[#0C2D57]">
                  {details.availability}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href={details.ctaHref}
                className="group inline-flex w-full items-center justify-between rounded-full bg-[#FDE047] py-2.5 pl-6 pr-3 text-[15px] font-medium text-[#171717] shadow-[0_8px_24px_rgba(12,45,87,0.1)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#FEF08A] hover:shadow-[0_12px_28px_rgba(253,224,71,0.45)] active:translate-y-0"
              >
                <span>{details.ctaText}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0C2D57] text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5"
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
          </aside>
        </div>
      </div>
    </section>
  );
}
