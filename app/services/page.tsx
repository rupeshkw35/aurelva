import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { Services } from "@/components/Collections";

const banner = banners.ServicesBanner;
export const metadata = {
  title: [banner.headingPart1, banner.headingPart2].join(" ").trim(),
  description: banner.description,
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner data={banner} />
      <Services />
    </>
  );
}
