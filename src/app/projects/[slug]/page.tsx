import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectPreview } from "@/components/previews/ProjectPreview";
import { Reveal } from "@/components/Reveal";
import { getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: `${project.title} (concept)`, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="shell pt-32 pb-24 md:pt-44 md:pb-40">
      <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors hover:text-paper">
        <ArrowLeft aria-hidden="true" className="size-4" />
        All projects
      </Link>

      <h1 className="heading mt-8 max-w-5xl">{project.title}</h1>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{project.summary}</p>
      <p className="mt-6 text-sm">
        {project.type}. Concept project by NOVEX Studio, not client work.
      </p>

      <Reveal className="mt-12 overflow-hidden rounded-xl border border-line bg-surface">
        <ProjectPreview slug={project.slug} label={`Interface concept: ${project.title}`} />
      </Reveal>

      <div className="mt-20 grid gap-14 md:grid-cols-12">
        <div className="space-y-12 md:col-span-7">
          <section>
            <h2 className="wide text-2xl font-semibold">The problem</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{project.problem}</p>
          </section>
          <section>
            <h2 className="wide text-2xl font-semibold">The approach</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{project.solution}</p>
          </section>
        </div>
        <div className="space-y-12 md:col-span-4 md:col-start-9">
          {[
            ["What it includes", project.features],
            ["Proposed stack", project.stack],
          ].map(([title, items]) => (
            <section key={title as string}>
              <h2 className="wide text-lg font-semibold">{title}</h2>
              <ul className="mt-4 text-muted">
                {(items as string[]).map((item) => (
                  <li key={item} className="border-b border-line py-3">{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
        <Link href={`/?service=${project.service}#contact`} className="btn btn-solid">
          Discuss a similar project
        </Link>
        <Link href={`/projects/${next.slug}`} className="group inline-flex min-h-11 items-center gap-3 text-muted transition-colors hover:text-paper">
          Next: {next.title}
          <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
