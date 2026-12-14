import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import Reviews from "@/components/Reviews";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const testimonialsBanner =
  typedContent.NexOilGas.sections.PageBanner.variants.TestimonialsBanner;

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={testimonialsBanner} />
      <Reviews />
      <WhyChooseUs />
      <Footer />
    </main>
  );
}
