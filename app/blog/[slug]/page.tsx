import { notFound } from "next/navigation";
import { posts } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { labels } from "@/data/resort";
import Blog from "@/components/Blog";
import { TextLink } from "@/components/PageBanner";

type Props = PageProps<"/blog/[slug]">;

export function generateStaticParams() {
  return posts.map((item) => ({ slug: item.href.split("/").pop()! }));
}

async function getItem({ params }: Props) {
  const { slug } = await params;
  return posts.find((item) => item.href === `/blog/${slug}`) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const post = await getItem(props);
  return { title: post.title, description: post.excerpt };
}

export default async function DetailPage(props: Props) {
  const post = await getItem(props);
  const banner = { backgroundImage: post.image, backgroundAlt: post.imageAlt, headingPart1: post.title };
  return (
    <>
      <PageBanner
        data={{ ...banner, eyebrow: post.category, description: [post.date, post.readTime].join(" · ") }}
      />
      <article className="wrap space prose">
        <p className="lead">{post.excerpt}</p>
        {post.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <TextLink href="/blog">{labels.blogBack}</TextLink>
      </article>
      <div className="sand">
        <Blog except={post.slug} />
      </div>
    </>
  );
}
