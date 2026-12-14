import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const faqBanner =
  typedContent.NexOilGas.sections.PageBanner.variants.FAQBanner;

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={faqBanner} />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
