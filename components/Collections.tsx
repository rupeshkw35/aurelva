import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  activities,
  amenities,
  banners,
  labels,
  nav,
  services,
  serviceList,
  type Photo,
} from "@/data/resort";
import { Heading, Picture, TextLink } from "./PageBanner";

type Item = Photo & { href: string; title: string; shortDescription: string; category: string };

function Collection({ items, action }: { items: Item[]; action?: string }) {
  return (
    <div className="cards">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="card">
          <Picture photo={item} sizes="(max-width: 760px) 90vw, 30vw" />
          <h3>
            {item.title}
            <ArrowUpRight />
          </h3>
          <p>{item.shortDescription}</p>
          {action && <span className="card-action">{action}</span>}
        </Link>
      ))}
    </div>
  );
}

export function Experiences({ full = false }: { full?: boolean }) {
  const banner = banners.ExperiencesBanner;
  return (
    <section className={full ? undefined : "sand"}>
      <div className="wrap space">
        <Heading
          tag={banner.eyebrow}
          first={full ? labels.explore : banner.headingPart1}
          last={full ? undefined : banner.headingPart2}
        >
          <TextLink href={full ? "/services" : "/experiences"}>
            {full ? labels.services : labels.viewExperiences}
          </TextLink>
        </Heading>
        <Collection items={activities} />
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="wrap space">
      <Heading tag={services.eyebrow} first={services.headingPart1} last={services.headingPart2}>
        <p>{services.description}</p>
      </Heading>
      <Collection items={serviceList} action={services.learnMoreText} />
    </section>
  );
}

export function AmenitiesGrid() {
  return (
    <section className="wrap space">
      <Heading tag={nav.amenities} first={amenities.sideTitle} />
      <Collection
        items={serviceList.filter(
          (item) =>
            item.href.startsWith("/wellness") || item.href.startsWith("/services/private-dining"),
        )}
      />
    </section>
  );
}
