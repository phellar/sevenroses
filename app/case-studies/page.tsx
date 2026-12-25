import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { ProjectGrid } from "@/components/sections/CaseStudy";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Selected projects and products designed and built by Sevenroses Technology.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        title="Ideas turned into practical technology"
        lead="Selected client projects, along with two products of our own."
      />
      <section aria-label="Projects" className="bg-white py-16 lg:py-28">
        <h2 className="sr-only">Projects</h2>
        <div className="shell">
          <ProjectGrid />
        </div>
      </section>
      <CTA />
    </>
  );
}
