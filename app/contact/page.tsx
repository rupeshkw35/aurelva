import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const contactBanner =
  typedContent.NexOilGas.sections.PageBanner.variants.ContactBanner;

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={contactBanner} />
      <Contact />
      <Footer />
    </main>
  );
}
