import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import type { Banner, Photo } from "@/data/resort";

export default function PageBanner({ data, children }: { data: Banner; children?: ReactNode }) {
  return (
    <section className="banner">
      <div className="banner-photo">
        <Image
          src={data.backgroundImage}
          alt={data.backgroundAlt}
          fill
          sizes="(max-width: 760px) 100vw, 56vw"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="rise">
        <div className="eyebrow ornament">{data.eyebrow}</div>
        <h1>
          {data.headingPart1}
          {data.headingPart2 && (
            <>
              {" "}
              <em>{data.headingPart2}</em>
            </>
          )}
        </h1>
        {data.description && <p>{data.description}</p>}
        {children}
      </div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowRight size={20} />
    </Link>
  );
}

export function Picture({
  photo,
  sizes = "(max-width: 760px) 90vw, 44vw",
}: {
  photo: Photo;
  sizes?: string;
}) {
  return (
    <div className="picture">
      <Image src={photo.image} alt={photo.imageAlt} fill sizes={sizes} />
    </div>
  );
}

export function Heading({
  tag,
  first,
  last,
  children,
}: {
  tag: string;
  first: string;
  last?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{tag}</div>
        <h2>
          {first}
          {last && (
            <>
              {" "}
              <em>{last}</em>
            </>
          )}
        </h2>
      </div>
      {children}
    </div>
  );
}
