import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import ProjectCover, { BrowserFrame, PhoneFrame } from "@/components/ui/ProjectCover";
import CTA from "@/components/sections/CTA";
import { projects, testimonials } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.name, description: project.description } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const [, ...screens] = project.screens ?? [];
  // The first screen spans both columns, unless that would leave a single one beside a gap.
  const isWide = (i: number) => i === 0 && screens.length !== 2;
  const testimonial = testimonials.find((t) => t.id === project.testimonialId);

  return (
    <>
      <section className="on-dark bg-linear-to-b from-navy from-[calc(100%-9rem)] to-white to-[calc(100%-9rem)] text-white">
        <div className="shell pt-36 lg:pt-44">
          <h1 className="enter text-title">{project.name}</h1>
          <p className="enter mt-6 max-w-2xl text-lead text-white/75" style={{ "--delay": "100ms" } as React.CSSProperties}>
            {project.description}
          </p>
          {project.url && (
            <div className="enter mt-8" style={{ "--delay": "180ms" } as React.CSSProperties}>
              <Button href={project.url} variant="white" arrow>
                Visit {project.name}
              </Button>
            </div>
          )}
          <div className="mt-12 lg:mt-16">
            <ProjectCover project={project} large className={project.screens ? "h-72 sm:h-[30rem] lg:h-[38rem]" : "h-80 sm:h-[28rem]"} />
          </div>
        </div>
      </section>

      <section aria-label="Overview" className="bg-white py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <dl className="grid grid-cols-2 gap-6 self-start lg:grid-cols-1">
            <div>
              <dt className="text-sm text-muted">Sector</dt>
              <dd className="mt-1 font-semibold text-navy">{project.sector}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Type</dt>
              <dd className="mt-1 font-semibold text-navy">{project.type}</dd>
            </div>
          </dl>
          <div className="space-y-5 font-heading text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] font-medium leading-[1.45] tracking-[-0.01em] text-navy">
            {project.overview.map((p) => (
              <p key={p} className="reveal">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {screens.length > 0 && (
        <section aria-labelledby="screens-heading" className="bg-white pb-16 lg:pb-24">
          <div className="shell">
            <h2 id="screens-heading" className="reveal text-section text-navy">
              Inside the product
            </h2>
            {project.note && <p className="reveal mt-3 text-muted">{project.note}</p>}
            <div className="mt-8 grid gap-x-8 gap-y-12 lg:mt-12 lg:grid-cols-2">
              {screens.map((screen, i) => (
                <figure key={screen.src} className={`reveal ${isWide(i) ? "lg:col-span-2" : ""}`}>
                  <div
                    className={`overflow-hidden rounded-card ${isWide(i) ? "p-4 sm:p-10 lg:px-24 lg:py-16" : "p-4 sm:p-8"}`}
                    style={{ backgroundColor: project.color }}
                  >
                    <BrowserFrame
                      screen={screen}
                      sizes={isWide(i) ? "(min-width: 1280px) 990px, 90vw" : "(min-width: 1024px) 520px, 90vw"}
                    />
                  </div>
                  <figcaption className="mt-4 text-[0.9375rem] text-muted">{screen.caption}</figcaption>
                </figure>
              ))}
              {project.mobile && (
                <figure className="reveal lg:col-span-2">
                  <div className="flex h-[30rem] justify-center overflow-hidden rounded-card pt-12 lg:h-[36rem]" style={{ backgroundColor: project.color }}>
                    <PhoneFrame screen={project.mobile} className="h-fit w-64 lg:w-80" />
                  </div>
                  <figcaption className="mt-4 text-[0.9375rem] text-muted">{project.mobile.caption}</figcaption>
                </figure>
              )}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="features-heading" className="bg-mist py-16 lg:py-24">
        <div className="shell">
          <h2 id="features-heading" className="reveal text-section text-navy">
            {project.featuresTitle}
          </h2>
          <ul className={`mt-8 grid gap-6 lg:mt-12 ${project.features.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {project.features.map((f) => (
              <li key={f.title} className="reveal rounded-card border border-line bg-white p-7 lg:p-9">
                <h3 className="text-card text-navy">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {testimonial && (
        <section aria-label="Client feedback" className="bg-white py-16 lg:py-24">
          <figure className="shell">
            <blockquote className="reveal max-w-5xl font-heading text-[clamp(1.375rem,1.1rem+1.3vw,2.25rem)] font-medium leading-[1.4] tracking-[-0.015em]">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="reveal mt-8">
              <span className="block font-semibold text-navy">{testimonial.name}</span>
              <span className="mt-1 block text-sm text-muted">{testimonial.organization}</span>
            </figcaption>
          </figure>
        </section>
      )}

      <Link href={`/case-studies/${next.slug}`} className="group block border-t border-line bg-white">
        <div className="shell flex items-center justify-between gap-6 py-12 lg:py-16">
          <div>
            <p className="text-muted">Next project</p>
            <p className="mt-1 font-heading text-section font-bold tracking-[-0.03em] text-navy transition-colors duration-300 group-hover:text-violet">
              {next.name}
            </p>
          </div>
          <ArrowRight
            className="size-10 shrink-0 text-navy transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-3 group-hover:text-violet"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>
      </Link>
      <CTA />
    </>
  );
}
