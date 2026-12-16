import Link from "next/link";
import { hero, site } from "@/data/resort";
import PageBanner from "@/components/PageBanner";

const copy = site.notFound;

export default function NotFound() {
  return (
    <PageBanner
      data={{
        backgroundImage: hero.backgroundImage,
        backgroundAlt: hero.backgroundAlt,
        eyebrow: copy.code,
        headingPart1: copy.title,
        headingPart2: copy.end,
        description: copy.description,
      }}
    >
      <Link className="button light" href="/">
        {copy.link}
      </Link>
    </PageBanner>
  );
}
