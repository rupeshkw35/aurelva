import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { posts, journal, labels } from "@/data/resort";
import { Heading, Picture, TextLink } from "./PageBanner";

function Story({ post, feature = false }: { post: (typeof posts)[number]; feature?: boolean }) {
  return (
    <Link href={post.href} className={feature ? "card feature" : "card story"}>
      <Picture photo={post} />
      <div>
        <div className="eyebrow">{post.category}</div>
        <h3>
          {post.title}
          {!feature && <ArrowUpRight />}
        </h3>
        <p className="facts">
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </p>
        <p>{post.excerpt}</p>
        <span className="card-action">{journal.readMoreText}</span>
      </div>
    </Link>
  );
}

export default function Blog({ full = false, except }: { full?: boolean; except?: string }) {
  const list = full ? posts.slice(1) : posts.filter((item) => item.slug !== except);
  return (
    <section id="blog" className="wrap space">
      {full && <Story post={posts[0]} feature />}
      <Heading
        tag={journal.eyebrow}
        first={full || except ? labels.moreStories : journal.headingPart1}
        last={!full && !except ? journal.headingPart2 : undefined}
      >
        {!full && <TextLink href={journal.viewAllHref}>{journal.viewAllText}</TextLink>}
      </Heading>
      <div className={full || except ? "cards two" : "cards"}>
        {list.map((post) => (
          <Story key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
