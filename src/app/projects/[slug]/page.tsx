import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectCaseStudyPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#09090B] text-zinc-100">
      <div className="mx-auto max-w-4xl px-6 py-8 sm:px-8 sm:py-12">
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Back to home
        </Link>

        <header className="border-b border-zinc-900 pb-10 sm:pb-12">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 font-mono text-xs text-zinc-300">
              {project.metric}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-600">
              Engineering case study
            </span>
          </div>
          <h1 className="break-words text-4xl font-semibold tracking-tight text-zinc-100 sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            {project.tagline}
          </p>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white"
            >
              GitHub
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white"
              >
                Live Demo
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>
        </header>

        <div className="space-y-12 py-10 sm:space-y-16 sm:py-12">
          <section aria-labelledby="overview-title">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-zinc-600">
              01 / Context
            </p>
            <h2 id="overview-title" className="text-xl font-medium text-zinc-100 sm:text-2xl">
              Problem &amp; System Overview
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
              {project.overview}
            </p>
          </section>

          <section aria-labelledby="architecture-title">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-zinc-600">
              02 / Structure
            </p>
            <h2 id="architecture-title" className="text-xl font-medium text-zinc-100 sm:text-2xl">
              System Architecture
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">
              {project.architectureSummary}
            </p>
            <figure className="mt-6 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
              {project.diagramPath ? (
                <Image
                  src={project.diagramPath}
                  alt={`${project.title} system architecture`}
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                />
              ) : (
                <div className="p-5 sm:p-7">
                  <figcaption className="mb-5 flex items-center justify-between gap-4 border-b border-zinc-800 pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">
                    <span>Architecture flow</span>
                    <span>System blueprint</span>
                  </figcaption>
                  <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono text-sm leading-7 text-zinc-300">
                    {project.architectureSummary}
                  </pre>
                </div>
              )}
            </figure>
          </section>

          <section
            aria-labelledby="challenge-title"
            className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-7"
          >
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-zinc-600">
              03 / Engineering deep dive
            </p>
            <h2 id="challenge-title" className="text-xl font-medium text-zinc-100 sm:text-2xl">
              Hardest Engineering Challenge Solved
            </h2>
            <h3 className="mt-6 text-base font-medium text-zinc-200">
              {project.bottleneckTitle}
            </h3>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              {project.bottleneckSolution}
            </p>
          </section>

          <section aria-labelledby="tech-stack-title">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-zinc-600">
              04 / Implementation
            </p>
            <h2 id="tech-stack-title" className="text-xl font-medium text-zinc-100 sm:text-2xl">
              Complete Tech Stack
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} tech stack`}>
              {project.techStack.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md border border-zinc-800 bg-zinc-900/50 px-3 py-2 font-mono text-xs text-zinc-300"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}