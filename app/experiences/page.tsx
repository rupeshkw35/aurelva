import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { Experiences } from "@/components/Collections";

const banner = banners.ExperiencesBanner;
export const metadata = {
  title: [banner.headingPart1, banner.headingPart2].join(" ").trim(),
  description: banner.description,
};

export default function ExperiencesPage() {
  return (
    <>
      <PageBanner data={banner} />
      <Experiences full />
    </>
  );
}
