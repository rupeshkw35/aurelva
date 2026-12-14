import Image from "next/image";
import Link from "next/link";
import type { PageBannerVariant } from "@/data/type";

export default function PageBanner({ data }: { data: PageBannerVariant }) {
  const {
    backgroundImage,
    backgroundAlt,
    eyebrow,
    headingPart1,
    headingPart2,
    description,
    breadcrumbs,
  } = data;

  return (
    <section className="relative overflow-hidden bg-[#0C2D57] pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-48 lg:pb-28">
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        priority
        quality={90}
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071D3D]/70 via-[#0C2D57]/55 to-[#0C2D57]/75"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <nav aria-label="Breadcrumb" className="animate-hero-title">
          <ol className="flex items-center gap-2.5 text-[12.5px] font-medium tracking-[0.06em] text-white/80">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;

              return (
                <li key={crumb.href} className="flex items-center gap-2.5">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-[#FDE047]">
                      /
                    </span>
                  )}
                  {isLast ? (
                    <span className="text-white">{crumb.name}</span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="transition-colors duration-200 hover:text-[#FDE047]"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-5 flex items-center gap-3 animate-hero-title">
          <span
            aria-hidden="true"
            className="h-[1.5px] w-8 bg-[#FDE047]"
          />
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#FDE047] sm:text-[13px]">
            {eyebrow}
          </p>
        </div>

        <h1 className="animate-hero-title mt-3 font-serif text-[44px] font-medium leading-[1.02] tracking-[-0.02em] text-[#FAF6EE] sm:text-[58px] lg:text-[68px]">
          <span>{headingPart1} </span>
          <span className="italic text-[#FDE047]">{headingPart2}</span>
        </h1>

        <p className="animate-hero-subtitle mt-4 max-w-[540px] text-[16px] leading-[1.6] text-white/90 sm:text-[18px]">
          {description}
        </p>
      </div>
    </section>
  );
}
