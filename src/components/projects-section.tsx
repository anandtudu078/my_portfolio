import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-12 border-t border-zinc-900 py-20 sm:py-24"
    >
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-600">
            A few things I’m exploring
          </p>
          <h2
            id="projects-title"
            className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl"
          >
            Selected projects
          </h2>
        </div>
        <span className="hidden font-mono text-xs text-zinc-600 sm:block">01 — 06</span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="min-w-0 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700 sm:p-7"
          >
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
              <span className="font-mono text-xs text-zinc-600">0{index + 1}</span>
              <span className="max-w-full break-words rounded-full border border-zinc-800 px-2.5 py-1 font-mono text-[10px] text-zinc-400">
                {project.metric}
              </span>
            </div>

            <h3 className="break-words text-xl font-medium tracking-tight text-zinc-100">
              {project.title}
            </h3>
            <p className="mt-3 min-h-12 text-sm leading-6 text-zinc-500">
              {project.tagline}
            </p>

            <ul
              className="mt-5 flex flex-wrap gap-2"
              aria-label={`${project.title} technologies`}
            >
              {project.techStack.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md border border-zinc-800/80 bg-zinc-950/40 px-2.5 py-1.5 font-mono text-[11px] text-zinc-400"
                >
                  {technology}
                </li>
              ))}
            </ul>

            <nav
              aria-label={`${project.title} links`}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-zinc-800/80 pt-4 text-xs"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-zinc-200 transition-colors hover:text-white"
              >
                Case Study
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-500 transition-colors hover:text-zinc-200"
              >
                GitHub
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-500 transition-colors hover:text-zinc-200"
                >
                  Live Demo
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              )}
            </nav>
          </article>
        ))}
      </div>
    </section>
  );
}