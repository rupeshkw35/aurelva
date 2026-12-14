import Image from "next/image";
import Link from "next/link";
import type { RoomItem } from "@/data/type";

export default function RoomDetail({ room }: { room: RoomItem }) {
  return (
    <section className="relative overflow-hidden bg-[#FDFDFD] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <Link
          href="/rooms"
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
          <span>Back to all rooms</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] shadow-[0_20px_50px_rgba(12,45,87,0.12)]">
              <Image
                src={room.image}
                alt={room.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 62vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div>
              <h2 className="font-serif text-[32px] font-medium leading-tight text-[#0C2D57] sm:text-[38px]">
                {room.title}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
                {room.description}
              </p>
            </div>

            <div className="rounded-[14px] bg-white p-7 shadow-[0_12px_32px_rgba(12,45,87,0.06)] ring-1 ring-[#0C2D57]/5">
              <h3 className="font-serif text-[22px] font-medium text-[#0C2D57]">
                Suite Highlights
              </h3>
              <span
                aria-hidden="true"
                className="mt-2 block h-[2px] w-8 bg-[#F4B81D]"
              />
              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {room.highlights.map((item) => (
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
          </div>

          <aside className="rounded-[16px] bg-white p-7 shadow-[0_20px_50px_rgba(12,45,87,0.09)] ring-1 ring-[#0C2D57]/5 lg:sticky lg:top-28 lg:col-span-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
              Starting Rate
            </p>
            <p className="mt-1 font-serif text-[30px] font-medium text-[#0C2D57]">
              {room.pricePerNight}
            </p>

            <div className="mt-6 space-y-4 border-t border-b border-[#E2E8F0] py-5">
              <div className="flex items-center justify-between text-[14.5px]">
                <span className="text-[#64748B]">Capacity</span>
                <span className="font-medium text-[#0C2D57]">{room.guests}</span>
              </div>
              <div className="flex items-center justify-between text-[14.5px]">
                <span className="text-[#64748B]">Suite Size</span>
                <span className="font-medium text-[#0C2D57]">{room.size}</span>
              </div>
              <div className="flex items-center justify-between text-[14.5px]">
                <span className="text-[#64748B]">Bedding</span>
                <span className="font-medium text-[#0C2D57]">{room.bedType}</span>
              </div>
              <div className="flex items-center justify-between text-[14.5px]">
                <span className="text-[#64748B]">View</span>
                <span className="font-medium text-[#0C2D57]">{room.view}</span>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/contact"
                className="group inline-flex w-full items-center justify-between rounded-full bg-[#FDE047] py-2.5 pl-6 pr-3 text-[15px] font-medium text-[#171717] shadow-[0_8px_24px_rgba(12,45,87,0.1)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#FEF08A] hover:shadow-[0_12px_28px_rgba(253,224,71,0.45)] active:translate-y-0"
              >
                <span>Reserve this suite</span>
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
