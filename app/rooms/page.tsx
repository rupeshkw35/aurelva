import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Rooms from "@/components/Rooms";

const banner = banners.RoomsBanner;
export const metadata = {
  title: [banner.headingPart1, banner.headingPart2].join(" ").trim(),
  description: banner.description,
};

export default function RoomsPage() {
  return (
    <>
      <PageBanner data={banner} />
      <Rooms full />
    </>
  );
}
