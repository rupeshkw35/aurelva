import { notFound } from "next/navigation";
import { roomList } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { rooms, site } from "@/data/resort";
import Rooms from "@/components/Rooms";
import { Highlights } from "@/components/Details";
import { Picture, TextLink } from "@/components/PageBanner";

type Props = PageProps<"/rooms/[slug]">;

export function generateStaticParams() {
  return roomList.map((item) => ({ slug: item.href.split("/").pop()! }));
}

async function getItem({ params }: Props) {
  const { slug } = await params;
  return roomList.find((item) => item.href === `/rooms/${slug}`) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const room = await getItem(props);
  return { title: room.title, description: room.description };
}

export default async function DetailPage(props: Props) {
  const room = await getItem(props);
  const banner = { backgroundImage: room.image, backgroundAlt: room.imageAlt, headingPart1: room.title };
  const copy = site.room;
  const specs = [
    [copy.capacity, room.guests],
    [copy.size, room.size],
    [copy.bed, room.bedType],
    [copy.view, room.view],
  ];
  return (
    <>
      <PageBanner
        data={{
          ...banner,
          eyebrow: rooms.eyebrow,
          description: [room.guests, room.size, room.view].join(" · "),
        }}
      />
      <section className="wrap space split detail room">
        <div>
          <Picture photo={room} />
          <p className="lead">{room.description}</p>
          <Highlights title={copy.highlights} items={room.highlights} />
          <TextLink href="/rooms">{copy.back}</TextLink>
        </div>
        <div className="details-panel">
          <div className="eyebrow">{copy.rate}</div>
          <h2>{room.pricePerNight}</h2>
          <dl>
            {specs.map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <Link className="button" href={`/booking?room=${room.slug}`}>
            {copy.reserve}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <Rooms except={room.slug} />
    </>
  );
}
