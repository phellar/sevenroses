import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data";

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function ProjectGrid() {
  return (
    <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-y-20">
      {projects.map((project, i) => {
        // An odd project at the end takes the whole width.
        const alone = i === projects.length - 1 && i % 2 === 0;
        return (
          <ProjectCard
            key={project.slug}
            project={project}
            tall={alone}
            className={alone ? "lg:col-span-12" : spans[i % spans.length]}
          />
        );
      })}
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section id="case-studies" aria-labelledby="case-studies-heading" className="bg-mist py-20 lg:py-32">
      <div className="shell">
        <div className="reveal mb-12 max-w-3xl lg:mb-16">
          <h2 id="case-studies-heading" className="text-section text-navy">
            Some projects we&rsquo;ve built
          </h2>
          <p className="mt-5 max-w-2xl text-lead text-muted">
            Selected projects and products that show how we turn ideas into practical technology.
          </p>
        </div>
        <ProjectGrid />
      </div>
    </section>
  );
}
