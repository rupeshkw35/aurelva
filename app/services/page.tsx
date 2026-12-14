import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import ServicesList from "@/components/ServicesList";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const servicesBanner =
  typedContent.NexOilGas.sections.PageBanner.variants.ServicesBanner;

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={servicesBanner} />
      <ServicesList />
      <Footer />
    </main>
  );
}
