import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const aboutBanner =
  typedContent.NexOilGas.sections.PageBanner.variants.AboutBanner;

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={aboutBanner} />
      <About />
      <WhyChooseUs />
      <Footer />
    </main>
  );
}
