import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import Rooms from "@/components/Rooms";
import Amenities from "@/components/Amenities";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData } from "@/data/type";

const typedContent = contentData as ContentData;
const roomsBanner =
  typedContent.NexOilGas.sections.PageBanner.variants.RoomsBanner;

export default function RoomsPage() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={roomsBanner} />
      <Rooms />
      <Amenities />
      <Footer />
    </main>
  );
}
