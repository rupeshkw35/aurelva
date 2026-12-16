import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { contact, footer, nav, route } from "@/data/resort";

const columns = [
  ...footer.columns,
  {
    title: nav.plan,
    links: [
      { name: nav.services, href: "/services" },
      { name: nav.amenities, href: "/amenities" },
      { name: nav.wellness, href: "/wellness" },
      { name: nav.gallery, href: "/gallery" },
      { name: nav.offers, href: "/offers" },
      { name: footer.cta.buttonText, href: "/booking" },
    ],
  },
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-head">
          <h2>{footer.cta.heading}</h2>
          <Link href="/booking" className="button light">
            {footer.cta.buttonText}
            <ArrowUpRight size={19} />
          </Link>
          <Link href={footer.cta.linkHref}>{footer.cta.linkText}</Link>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/">
              <Image src={footer.logo} width={201} height={67} alt={footer.logoAlt} />
            </Link>
            <p>{footer.tagline}</p>
            {contact.channels.map((channel) => (
              <a key={channel.href} href={channel.href}>
                {channel.linkText}
              </a>
            ))}
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <div className="eyebrow">{column.title}</div>
              {column.links.map((link) => (
                <Link key={link.href} href={route(link.href)}>
                  {link.name}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-base">
          <span>{footer.bottomBar.copyright}</span>
          <div>
            {footer.social.map((item) => (
              <a key={item.icon} href={item.href} target="_blank" rel="noreferrer">
                {item.name}
              </a>
            ))}
          </div>
          <a href="#top" className="round" aria-label={nav.back}>
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
