import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import FAQ, { Policies } from "@/components/FAQ";

const banner = banners.FAQBanner;
export const metadata = {
  title: [banner.headingPart1, banner.headingPart2].join(" ").trim(),
  description: banner.description,
};

export default function FaqsPage() {
  return (
    <>
      <PageBanner data={banner} />
      <FAQ full />
      <Policies />
    </>
  );
}
