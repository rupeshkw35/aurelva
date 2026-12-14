"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import contentData from "@/data/content.json";
import type { ContentData, HeaderVariant } from "@/data/type";

const typedContent = contentData as ContentData;
const headerContent: HeaderVariant =
  typedContent.NexOilGas.sections.Header.variants.NexOilGasHeader1;

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const isMobileMenuOpen = openPathname === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { logo, logoAlt, links, button, buttonHref } = headerContent;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 animate-navbar-enter">
      {/* Gutter: adds breathing room around the floating pill after scroll */}
      <div
        className={`transition-[padding] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isScrolled ? "px-4 pt-3 sm:px-6" : "px-0 pt-0"
        }`}
      >
        {/* Bar → floating pill */}
        <div
          className={`pointer-events-auto relative isolate mx-auto w-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            isScrolled
              ? "h-[56px] max-w-[860px] rounded-[28px] border border-white/20"
              : "h-[86px] max-w-[1380px] rounded-[0px] border border-transparent"
          }`}
        >
          {/* Pill surface (fades in so the gradient & shadow animate smoothly) */}
          <span
            aria-hidden="true"
            className={`absolute inset-0 -z-10 rounded-[inherit] bg-[linear-gradient(180deg,rgba(12,45,87,0.38)_0%,rgba(12,45,87,0.5)_100%)] shadow-[0_18px_50px_-14px_rgba(7,24,48,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-2xl backdrop-saturate-150 transition-opacity duration-500 ease-out ${
              isScrolled ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            className={`flex h-full items-center justify-between transition-[padding] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              isScrolled
                ? "pl-5 pr-2.5 sm:pl-6"
                : "px-6 sm:px-10 lg:px-14"
            }`}
          >
            <Link
              href="/"
              className="relative flex shrink-0 items-center transition-opacity duration-300 hover:opacity-90"
            >
              <Image
                src={logo}
                alt={logoAlt}
                width={220}
                height={56}
                priority
                className={`w-auto object-contain transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isScrolled ? "h-7 sm:h-8" : "h-10 sm:h-11"
                }`}
              />
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 md:flex lg:gap-2"
            >
              {links.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative rounded-full px-3.5 py-2 text-[14px] font-normal tracking-[0.01em] transition-colors duration-300 lg:px-4 lg:text-[14.5px] ${
                      isActive
                        ? "text-white"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-3.5 bottom-[5px] h-[1.5px] origin-center rounded-full bg-[#FDE047] transition-all duration-300 ease-out lg:inset-x-4 ${
                        isActive
                          ? "scale-x-100 opacity-100"
                          : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-60"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center md:flex">
              <Link
                href={buttonHref}
                className={`inline-flex items-center justify-center bg-[#FAF6ED] font-medium tracking-[0.01em] text-[#171717] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white hover:shadow-[0_6px_20px_rgba(0,0,0,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A2142] active:scale-[0.97] ${
                  isScrolled
                    ? "rounded-full px-5 py-2 text-[13.5px]"
                    : "rounded-full px-6 py-2.5 text-[14px]"
                }`}
              >
                {button}
              </Link>
            </div>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              onClick={() =>
                setOpenPathname((prev) => (prev === pathname ? null : pathname))
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/10 md:hidden"
            >
              <span className="flex flex-col gap-1.5">
                <span
                  className={`block h-[1.5px] w-5 bg-white transition-transform duration-300 ${
                    isMobileMenuOpen ? "translate-y-[7.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-5 bg-white transition-opacity duration-300 ${
                    isMobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-5 bg-white transition-transform duration-300 ${
                    isMobileMenuOpen ? "-translate-y-[7.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>

          {/* Mobile menu — floating card under the pill */}
          <div
            className={`absolute inset-x-0 top-full mt-2 origin-top rounded-[24px] border border-white/20 bg-[#0C2D57]/55 p-3 shadow-[0_24px_60px_-16px_rgba(7,24,48,0.5)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
              isMobileMenuOpen
                ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
            }`}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {links.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpenPathname(null)}
                    className={`flex items-center justify-between rounded-full px-5 py-3 text-[15px] transition-colors duration-200 ${
                      isActive
                        ? "bg-white/12 font-medium text-white"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Link
                href={buttonHref}
                onClick={() => setOpenPathname(null)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#FAF6ED] px-6 py-3 text-[14px] font-medium text-[#171717] transition-all duration-300 hover:bg-white active:scale-[0.98]"
              >
                {button}
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}