import { notFound } from "next/navigation";
import { servicePages } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { ServiceDetails } from "@/components/Details";

type Props = PageProps<"/services/[slug]">;

export function generateStaticParams() {
  return servicePages.map((item) => ({ slug: item.href.split("/").pop()! }));
}

async function getItem({ params }: Props) {
  const { slug } = await params;
  return servicePages.find((item) => item.href === `/services/${slug}`) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const service = await getItem(props);
  return { title: service.title, description: service.shortDescription };
}

export default async function DetailPage(props: Props) {
  const service = await getItem(props);
  const banner = {
    backgroundImage: service.image,
    backgroundAlt: service.imageAlt,
    headingPart1: service.title,
  };
  return (
    <>
      <PageBanner
        data={{ ...banner, eyebrow: service.category, description: service.shortDescription }}
      />
      <ServiceDetails item={service} single />
    </>
  );
}
