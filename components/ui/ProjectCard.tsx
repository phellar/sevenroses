import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import ProjectCover from "./ProjectCover";


export default function ProjectCard({ project, className = "", tall = false }: { project: Project; className?: string; tall?: boolean }) {
  return (
    <article className={`reveal ${className}`}>
      <Link href={`/case-studies/${project.slug}`} className="group block rounded-card">
        <ProjectCover project={project} className={tall ? "h-72 sm:h-96 lg:h-[36rem]" : "h-72 sm:h-96"} />
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-card text-navy">{project.name}</h3>
            <p className="mt-1.5 text-sm font-medium text-violet">
              {project.sector}, {project.type.toLowerCase()}
            </p>
          </div>
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-line text-navy transition-colors duration-300 group-hover:border-violet group-hover:bg-violet group-hover:text-white">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </div>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">{project.description}</p>
      </Link>
    </article>
  );
}
