import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const heroBg = typedContent.NexOilGas.sections.Hero.variants.NexOilGasHero1;

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden pt-32 pb-24">
        <Image
          src={heroBg.backgroundImage}
          alt={heroBg.backgroundAlt}
          fill
          priority
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#071D3D]/65 backdrop-blur-[2px]"
        />

        <div className="relative z-10 mx-auto max-w-[680px] px-6 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-[#FDE047]">
            404
          </p>
          <h1 className="mt-3 font-serif text-[46px] font-medium leading-[1.04] tracking-[-0.02em] text-[#FAF6EE] sm:text-[62px]">
            <span>Drifted off </span>
            <span className="italic text-[#FDE047]">the coast.</span>
          </h1>
          <p className="mt-4 text-[16px] leading-[1.6] text-white/85 sm:text-[18px]">
            The page you are looking for could not be found. Return to the shore and continue exploring Aurelva.
          </p>
          <div className="mt-8">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-full bg-[#FDE047] py-2.5 pl-6 pr-3 text-[15px] font-medium text-[#171717] shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#FEF08A]"
            >
              <span>Return home</span>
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
        </div>
      </section>
      <Footer />
    </main>
  );
}
