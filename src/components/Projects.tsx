import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/content/projects";
import { ProjectPreview } from "./previews/ProjectPreview";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-40">
      <div className="shell">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 className="heading md:col-span-8">Selected projects</h2>
          <p className="max-w-sm leading-relaxed text-muted md:col-span-4">
            These are concept projects we made to show how we think. They are not client work.
          </p>
        </Reveal>

        <ul className="mt-16 grid gap-x-6 gap-y-16 md:mt-24 md:grid-cols-12 md:gap-y-24">
          {projects.map((project, i) => (
            <li
              key={project.slug}
              className={i % 4 === 0 || i % 4 === 3 ? "md:col-span-7" : "md:col-span-5"}
            >
              <Reveal delay={(i % 2) * 0.1}>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <div className="overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-500 group-hover:border-line-strong">
                    <ProjectPreview
                      slug={project.slug}
                      label={`Interface concept: ${project.title}`}
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="wide text-2xl font-semibold tracking-tight">{project.title}</h3>
                      <p className="mt-2 max-w-md leading-relaxed text-muted">{project.summary}</p>
                      <p className="mt-4 flex flex-wrap gap-2 text-xs">
                        <span className="rounded-full border border-line-strong px-3 py-1">{project.type}</span>
                        <span className="rounded-full border border-line-strong px-3 py-1 text-muted">Concept</span>
                      </p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 transition-transform duration-300 group-hover:rotate-45"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
