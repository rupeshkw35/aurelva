import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import ServiceDetail from "@/components/ServiceDetail";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData, PageBannerVariant } from "@/data/type";

const typedContent = contentData as ContentData;
const services =
  typedContent.NexOilGas.sections.Services.variants.NexOilGasServices1.items;

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const bannerData: PageBannerVariant = {
    backgroundImage: service.image,
    backgroundAlt: service.imageAlt,
    eyebrow: service.category,
    headingPart1: service.title,
    headingPart2: "",
    description: service.shortDescription,
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
      { name: service.title, href: `/services/${service.slug}` },
    ],
  };

  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={bannerData} />
      <ServiceDetail service={service} />
      <Footer />
    </main>
  );
}
