import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/sections/CTA";
import Prose from "@/components/ui/Prose";
import { formatDate, posts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return post
    ? {
        title: post.title,
        description: post.summary,
        openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date },
      }
    : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const others = posts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <article>
        <header className="on-dark bg-linear-to-b from-navy from-[calc(100%-9rem)] to-white to-[calc(100%-9rem)] text-white">
          <div className="shell pt-36 lg:pt-44">
            <h1 className="enter max-w-4xl text-title">{post.title}</h1>
            <p className="enter mt-6 text-white/75" style={{ "--delay": "100ms" } as React.CSSProperties}>
              {post.topic}, <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
            <ViewTransition name={`post-${post.slug}`}>
              <div className="relative mt-12 h-72 overflow-hidden rounded-card sm:h-[30rem]">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  loading="eager"
                  sizes="(min-width: 1280px) 1184px, 95vw"
                  className="object-cover"
                />
              </div>
            </ViewTransition>
          </div>
        </header>
        <div className="shell flex justify-center py-16 lg:py-24">
          <Prose sections={post.sections} />
        </div>
      </article>

      <section aria-labelledby="more-heading" className="border-t border-line bg-mist py-16 lg:py-24">
        <div className="shell">
          <h2 id="more-heading" className="text-section text-navy">
            Keep reading
          </h2>
          <ul className="mt-8 border-t border-line">
            {others.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <Link href={`/blog/${p.slug}`} className="group grid gap-2 py-7 md:grid-cols-2 md:gap-12">
                  <h3 className="text-card text-navy transition-colors duration-300 group-hover:text-violet">{p.title}</h3>
                  <p className="leading-relaxed text-muted">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTA />
    </>
  );
}
