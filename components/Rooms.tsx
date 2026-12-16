import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hero, rooms, roomList, site, type Room } from "@/data/resort";
import { Heading, Picture, TextLink } from "./PageBanner";

export function RoomCard({ room }: { room: Room }) {
  return (
    <Link href={room.href} className="card">
      <Picture photo={room} />
      <h3>
        {room.title}
        <ArrowUpRight />
      </h3>
      <p className="facts">
        <span>{room.size}</span>
        <span>{room.guests}</span>
        <span>{room.pricePerNight}</span>
      </p>
    </Link>
  );
}

export default function Rooms({ full = false, except }: { full?: boolean; except?: string }) {
  const list = except
    ? roomList.filter((room) => room.slug !== except)
    : full
      ? roomList
      : roomList.filter((room) => room.featured || room === roomList[1]);

  return (
    <section className={full ? undefined : "sand"} id="rooms">
      <div className="wrap space">
        <Heading
          tag={rooms.eyebrow}
          first={except ? site.room.other : full ? rooms.tagline : rooms.headingPart1}
          last={!full && !except ? rooms.headingPart2 : undefined}
        >
          {!full && <TextLink href="/rooms">{site.room.all}</TextLink>}
          {full && <TextLink href="/booking">{hero.ctaText}</TextLink>}
        </Heading>
        <div className={except ? "cards" : "cards two"}>
          {list.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>
      </div>
    </section>
  );
}
