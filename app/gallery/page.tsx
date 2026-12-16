import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Gallery from "@/components/Gallery";

const banner = banners.gallery;
export const metadata = { title: [banner.headingPart1, banner.headingPart2].join(" ").trim() };

export default function GalleryPage() {
  return (
    <>
      <PageBanner data={banner} />
      <Gallery />
    </>
  );
}
