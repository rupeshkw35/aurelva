import { notFound } from "next/navigation";
import { activities } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { labels } from "@/data/resort";
import { Highlights } from "@/components/Details";
import { TextLink } from "@/components/PageBanner";

type Props = PageProps<"/experiences/[slug]">;

export function generateStaticParams() {
  return activities.map((item) => ({ slug: item.href.split("/").pop()! }));
}

async function getItem({ params }: Props) {
  const { slug } = await params;
  return activities.find((item) => item.href === `/experiences/${slug}`) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const activity = await getItem(props);
  return { title: activity.title, description: activity.shortDescription };
}

export default async function DetailPage(props: Props) {
  const activity = await getItem(props);
  const banner = {
    backgroundImage: activity.image,
    backgroundAlt: activity.imageAlt,
    headingPart1: activity.title,
  };
  const { details } = activity;
  return (
    <>
      <PageBanner data={{ ...banner, eyebrow: activity.category }} />
      <section className="wrap space split detail">
        <div>
          <h2>{activity.shortDescription}</h2>
          <p>{details.overview}</p>
          <TextLink href="/experiences">{labels.backExperiences}</TextLink>
        </div>
        <div className="details-panel">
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
          <Highlights title={labels.included} items={details.inclusions} />
          <Link className="button" href="/contact">
            {labels.reserveExperience}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
