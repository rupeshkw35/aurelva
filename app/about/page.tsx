import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import About from "@/components/About";

const banner = banners.AboutBanner;
export const metadata = {
  title: [banner.headingPart1, banner.headingPart2].join(" ").trim(),
  description: banner.description,
};

export default function AboutPage() {
  return (
    <>
      <PageBanner data={banner} />
      <About full />
    </>
  );
}
