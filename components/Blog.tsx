"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import contentData from "@/data/content.json";
import type { BlogVariant, ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const blogContent: BlogVariant =
  typedContent.NexOilGas.sections.Blog.variants.NexOilGasBlog1;

export default function Blog() {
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
    headingPart1,
    headingPart2,
    sideDescription,
    viewAllText,
    viewAllHref,
    readMoreText,
    items,
  } = blogContent;

  return (
    <section
      ref={sectionRef}
      id="blog"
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
            <p className="text-[14.5px] leading-[1.55] text-[#475569] sm:text-[15px]">
              {sideDescription}
            </p>
            <Link
              href={viewAllHref}
              className="group mt-2.5 inline-flex items-center gap-2 text-[14px] font-medium text-[#0C2D57] transition-colors duration-200 hover:text-[#1D4E89]"
            >
              <span>{viewAllText}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4 text-[#F4B81D] transition-transform duration-300 ease-out group-hover:translate-x-1"
              >
                <path
                  d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>

        <div className="mt-11 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-9">
          {items.map((post, index) => (
            <Link
              key={post.slug}
              href={post.href}
              style={{
                transitionDelay: `${120 + index * 90}ms`,
              }}
              className={`group flex flex-col transition-all duration-700 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] shadow-[0_16px_38px_rgba(12,45,87,0.1)]">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0C2D57] shadow-sm backdrop-blur-sm">
                  {post.category}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-[12.5px] font-medium text-[#64748B]">
                <span>{post.date}</span>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  •
                </span>
                <span>{post.readTime}</span>
              </div>

              <h3 className="mt-2 font-serif text-[22px] font-medium leading-[1.25] text-[#0C2D57] transition-colors duration-300 group-hover:text-[#16427A] sm:text-[24px]">
                {post.title}
              </h3>

              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#475569]">
                {post.excerpt}
              </p>

              <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-[#0C2D57]">
                <span>{readMoreText}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 text-[#F4B81D] transition-transform duration-300 ease-out group-hover:translate-x-1.5"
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
          ))}
        </div>
      </div>
    </section>
  );
}
