import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Contact from "@/components/Contact";

const banner = banners.ContactBanner;
export const metadata = {
  title: [banner.headingPart1, banner.headingPart2].join(" ").trim(),
  description: banner.description,
};

export default function ContactPage() {
  return (
    <>
      <PageBanner data={banner} />
      <Contact />
    </>
  );
}
