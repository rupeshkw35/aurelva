import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const blogBanner =
  typedContent.NexOilGas.sections.PageBanner.variants.BlogBanner;

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={blogBanner} />
      <Blog />
      <Footer />
    </main>
  );
}
