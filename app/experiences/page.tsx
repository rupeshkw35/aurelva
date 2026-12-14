import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import Amenities from "@/components/Amenities";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const experiencesBanner =
  typedContent.NexOilGas.sections.PageBanner.variants.ExperiencesBanner;

export default function ExperiencesPage() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={experiencesBanner} />
      <Amenities />
      <WhyChooseUs />
      <Footer />
    </main>
  );
}
