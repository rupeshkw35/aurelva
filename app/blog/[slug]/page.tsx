import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import BlogDetail from "@/components/BlogDetail";
import Footer from "@/components/Footer";
import contentData from "@/data/content.json";
import type { ContentData, PageBannerVariant } from "@/data/type";

const typedContent = contentData as ContentData;
const posts =
  typedContent.NexOilGas.sections.Blog.variants.NexOilGasBlog1.items;

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const bannerData: PageBannerVariant = {
    backgroundImage: post.image,
    backgroundAlt: post.imageAlt,
    eyebrow: post.category,
    headingPart1: post.title,
    headingPart2: "",
    description: `${post.date} • ${post.readTime}`,
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Journal", href: "/blog" },
      { name: post.category, href: `/blog/${post.slug}` },
    ],
  };

  return (
    <main className="min-h-screen bg-[#0C2D57]">
      <Navbar />
      <PageBanner data={bannerData} />
      <BlogDetail post={post} />
      <Footer />
    </main>
  );
}
