import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import RoomDetail from "@/components/RoomDetail";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData, PageBannerVariant } from "@/data/type";

const typedContent = contentData as ContentData;
const rooms =
  typedContent.NexOilGas.sections.Rooms.variants.NexOilGasRooms1.items;

export function generateStaticParams() {
  return rooms.map((room) => ({
    slug: room.slug,
  }));
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = rooms.find((item) => item.slug === slug);

  if (!room) {
    notFound();
  }

  const bannerData: PageBannerVariant = {
    backgroundImage: room.image,
    backgroundAlt: room.imageAlt,
    eyebrow: "ROOMS & SUITES",
    headingPart1: room.title,
    headingPart2: "",
    description: `${room.guests} • ${room.size} • ${room.view}`,
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Rooms", href: "/rooms" },
      { name: room.title, href: `/rooms/${room.slug}` },
    ],
  };

  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={bannerData} />
      <RoomDetail room={room} />
      <Footer />
    </main>
  );
}
