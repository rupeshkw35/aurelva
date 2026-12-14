"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import contentData from "@/data/content.json";
import type { ContentData, ServicesVariant } from "@/data/type";

const typedContent = contentData as ContentData;
const servicesContent: ServicesVariant =
  typedContent.NexOilGas.sections.Services.variants.NexOilGasServices1;

export default function ServicesList() {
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
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const {
    eyebrow,
    headingPart1,
    headingPart2,
    description,
    learnMoreText,
    items,
  } = servicesContent;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FDFDFD] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div
          className={`flex flex-col justify-between gap-6 lg:flex-row lg:items-end transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-8 bg-[#11315B]"
              />
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#11315B] sm:text-[13px]">
                {eyebrow}
              </p>
            </div>

            <h2 className="mt-3 font-serif text-[38px] font-medium leading-[1.04] tracking-[-0.02em] sm:text-[48px] lg:text-[56px]">
              <span className="text-[#0C2D57]">{headingPart1} </span>
              <span className="italic text-[#F4B81D]">{headingPart2}</span>
            </h2>
          </div>

          <div className="border-l-2 border-[#F4B81D] pl-5 lg:max-w-[420px] lg:pb-1">
            <p className="text-[15px] leading-[1.6] text-[#475569] sm:text-[16px]">
              {description}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
          {items.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              style={{
                transitionDelay: `${100 + (index % 3) * 80}ms`,
              }}
              className={`group flex flex-col overflow-hidden rounded-[16px] bg-white shadow-[0_16px_42px_rgba(12,45,87,0.08)] ring-1 ring-[#0C2D57]/5 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_56px_rgba(12,45,87,0.14)] ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0C2D57] shadow-sm backdrop-blur-sm">
                  {service.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-serif text-[23px] font-medium leading-snug text-[#0C2D57] transition-colors duration-300 group-hover:text-[#16427A] sm:text-[25px]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#475569]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                  <span className="text-[14px] font-medium text-[#0C2D57]">
                    {learnMoreText}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FDE047] text-[#171717] transition-transform duration-300 ease-out group-hover:translate-x-1"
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
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
