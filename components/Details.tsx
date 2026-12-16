import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { labels, type Service } from "@/data/resort";
import { Picture, TextLink } from "./PageBanner";

export function Highlights({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="highlights">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <Check size={18} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServiceDetails({
  item,
  id,
  single = false,
}: {
  item: Service;
  id?: string;
  single?: boolean;
}) {
  const { details } = item;
  return (
    <section className="alternating" id={id}>
      <div className="wrap space">
        <div className={single ? "split detail" : "split service"}>
          {!single && <Picture photo={item} />}
          <div>
            <div className="eyebrow">{item.category}</div>
            <h2>{single ? details.subtitle : item.title}</h2>
            {!single && <p className="lead">{details.subtitle}</p>}
            <p>{details.overview}</p>
            <dl>
              <div>
                <dt>{labels.duration}</dt>
                <dd>{details.duration}</dd>
              </div>
              <div>
                <dt>{labels.availability}</dt>
                <dd>{details.availability}</dd>
              </div>
            </dl>
            <Link className="button" href={details.ctaHref}>
              {details.ctaText}
              <ArrowUpRight size={18} />
            </Link>
          </div>
          {single && (
            <div className="details-panel">
              <Highlights title={details.highlightsTitle} items={details.highlights} />
              <Highlights title={details.inclusionsTitle} items={details.inclusions} />
              <TextLink href="/services">{details.backText}</TextLink>
            </div>
          )}
        </div>
        {!single && (
          <div className="split service-lists">
            <Highlights title={details.highlightsTitle} items={details.highlights} />
            <Highlights title={details.inclusionsTitle} items={details.inclusions} />
          </div>
        )}
      </div>
    </section>
  );
}
