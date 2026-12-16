"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { activities, footer, header, nav, roomList, site } from "@/data/resort";
import styles from "./Navbar.module.css";

const items = [
  {
    name: nav.resort,
    links: [
      [footer.columns[0].links[1].name, "/about"],
      [nav.amenities, "/amenities"],
      [nav.services, "/services"],
      [nav.offers, "/offers"],
      [nav.reviews, "/testimonials"],
      [nav.faqs, "/faqs"],
    ],
  },
  {
    name: nav.rooms,
    links: [[nav.allRooms, "/rooms"], ...roomList.map((room) => [room.title, room.href])],
  },
  { name: nav.dining, href: "/dining" },
  {
    name: nav.experiences,
    links: [
      [nav.allExperiences, "/experiences"],
      ...activities.map((item) => [item.title, item.href]),
      [nav.wellness, "/wellness"],
      [site.wedding.title, "/services/weddings"],
    ],
  },
  { name: nav.gallery, href: "/gallery" },
  header.links[3],
  { name: header.button, href: header.buttonHref },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState("");
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function close() {
    setMobile(false);
    setOpen("");
  }

  useEffect(() => {
    function scroll() {
      setScrolled(window.scrollY > 32);
    }
    function outside(event: Event) {
      if (!bar.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const expanded = bar.current?.querySelector<HTMLButtonElement>("nav button[aria-expanded=true]");
      if (expanded) {
        expanded.focus();
        setOpen("");
      } else if (toggle.current?.getAttribute("aria-expanded") === "true") {
        toggle.current.focus();
        close();
      }
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <header ref={bar} className={styles.bar} data-solid={scrolled || mobile} data-mobile={mobile}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} onClick={close}>
          <Image src={header.logo} alt={header.logoAlt} width={201} height={67} loading="eager" />
        </Link>
        <nav id="navigation" aria-label={mobile ? nav.mobile : nav.primary}>
          {items.map((item) =>
            "links" in item && item.links ? (
              <div key={item.name} className={styles.group}>
                <button
                  aria-expanded={open === item.name}
                  onClick={() => setOpen(open === item.name ? "" : item.name)}
                >
                  {item.name}
                  <ChevronDown size={14} />
                </button>
                {open === item.name && (
                  <div className={styles.dropdown}>
                    {item.links.map(([name, href]) => (
                      <Link key={href} href={href} onClick={close}>
                        {name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link href={item.href} key={item.href} onClick={close}>
                {item.name}
              </Link>
            ),
          )}
        </nav>
        <Link href="/booking" className={styles.book} onClick={close}>
          {footer.cta.buttonText}
          <ArrowUpRight size={19} />
        </Link>
        <button
          className={styles.toggle}
          ref={toggle}
          aria-label={nav.toggle}
          aria-expanded={mobile}
          aria-controls="navigation"
          onClick={() => {
            setMobile(!mobile);
            setOpen("");
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
