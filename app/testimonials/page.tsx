import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Reviews from "@/components/Reviews";

const banner = banners.TestimonialsBanner;
export const metadata = {
  title: [banner.headingPart1, banner.headingPart2].join(" ").trim(),
  description: banner.description,
};

export default function TestimonialsPage() {
  return (
    <>
      <PageBanner data={banner} />
      <Reviews full />
    </>
  );
}
