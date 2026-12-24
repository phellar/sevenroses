import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTA from "@/components/sections/CTA";
import { formatDate, posts, type Post } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical advice on planning, buying and building software from Sevenroses Technology.",
};

function PostCard({ post, lead = false }: { post: Post; lead?: boolean }) {
  return (
    <article className={lead ? "reveal md:col-span-2" : "reveal"}>
      <Link
        href={`/blog/${post.slug}`}
        className={`group grid h-full overflow-hidden rounded-card border border-line bg-white transition-colors duration-300 hover:border-violet/50 ${
          lead ? "md:grid-cols-2" : "grid-rows-[auto_1fr]"
        }`}
      >
        <ViewTransition name={`post-${post.slug}`}>
          <div className={`relative overflow-hidden ${lead ? "aspect-[16/10] md:aspect-auto md:min-h-96" : "aspect-[16/10]"}`}>
            <Image
              src={post.image}
              alt={post.alt}
              fill
              loading={lead ? "eager" : "lazy"}
              sizes="(min-width: 768px) 600px, 95vw"
              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
            />
          </div>
        </ViewTransition>
        <div className={`flex flex-col p-7 lg:p-9 ${lead ? "justify-center" : ""}`}>
          <p className="text-sm font-medium text-violet">{post.topic}</p>
          <h2 className={`mt-3 text-navy transition-colors duration-300 group-hover:text-violet ${lead ? "text-section" : "text-card"}`}>
            {post.title}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">{post.summary}</p>
          <time dateTime={post.date} className={`block pt-6 text-sm text-muted ${lead ? "" : "mt-auto"}`}>
            {formatDate(post.date)}
          </time>
        </div>
      </Link>
    </article>
  );
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Plain advice on building software"
        lead="Short, practical reads for people planning a website, an app or a new system."
      />
      <section aria-label="Articles" className="bg-mist py-16 lg:py-28">
        <div className="shell grid gap-6 md:grid-cols-2 lg:gap-8">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} lead={i === 0} />
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
