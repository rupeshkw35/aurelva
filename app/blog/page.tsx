import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Blog from "@/components/Blog";

const banner = banners.BlogBanner;
export const metadata = {
  title: [banner.headingPart1, banner.headingPart2].join(" ").trim(),
  description: banner.description,
};

export default function BlogPage() {
  return (
    <>
      <PageBanner data={banner} />
      <Blog full />
    </>
  );
}
