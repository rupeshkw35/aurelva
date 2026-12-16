import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Amenities from "@/components/Amenities";
import { Experiences } from "@/components/Collections";
import Reviews from "@/components/Reviews";
import Blog from "@/components/Blog";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      <Experiences />
      <Reviews />
      <Blog />
      <FAQ />
      <Contact />
    </>
  );
}
