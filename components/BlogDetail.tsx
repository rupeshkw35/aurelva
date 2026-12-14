import Image from "next/image";
import Link from "next/link";
import type { BlogPostItem } from "@/data/type";

export default function BlogDetail({ post }: { post: BlogPostItem }) {
  return (
    <article className="relative overflow-hidden bg-[#FDFDFD] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[920px] px-6 sm:px-10">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#0C2D57] transition-colors duration-200 hover:text-[#1D4E89]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4 text-[#F4B81D] transition-transform duration-300 ease-out group-hover:-translate-x-1"
          >
            <path
              d="M15.833 10H4.167m0 0 5-5m-5 5 5 5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Back to journal</span>
        </Link>

        <div className="mt-6 flex items-center gap-3 text-[13px] font-medium text-[#64748B]">
          <span className="rounded-full bg-[#EAF4FE] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0C2D57]">
            {post.category}
          </span>
          <span>{post.date}</span>
          <span aria-hidden="true">•</span>
          <span>{post.readTime}</span>
        </div>

        <h2 className="mt-4 font-serif text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-[#0C2D57] sm:text-[44px]">
          {post.title}
        </h2>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[16px] shadow-[0_20px_50px_rgba(12,45,87,0.12)]">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(min-width: 920px) 840px, 100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="mt-10 space-y-6 text-[16.5px] leading-[1.8] text-[#334155]">
          {post.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
