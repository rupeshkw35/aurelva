import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Amenities from "@/components/Amenities";
import WhyChooseUs from "@/components/WhyChooseUs";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      <WhyChooseUs />
      <Reviews />
      <FAQ />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}
