import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import ServiceDetail from "@/components/ServiceDetail";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const diningBanner =
  typedContent.NexOilGas.sections.PageBanner.variants.DiningBanner;
const diningService =
  typedContent.NexOilGas.sections.Services.variants.NexOilGasServices1.items.find(
    (item) => item.slug === "mediterranean-dining"
  ) ??
  typedContent.NexOilGas.sections.Services.variants.NexOilGasServices1.items[0];

export default function DiningPage() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={diningBanner} />
      <ServiceDetail service={diningService} />
      <Reviews />
      <Footer />
    </main>
  );
}
