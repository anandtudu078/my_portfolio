import Hero from "@/components/hero";
import BentoGrid from "@/components/bento-grid";
import { profile, projects, techStack, timeline } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090B] text-zinc-100">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <header className="flex h-20 items-center justify-between border-b border-zinc-900">
          <a
            href="#about"
            className="font-mono text-sm font-medium tracking-tight text-zinc-200"
            aria-label="Anand Tudu home"
          >
            AT<span className="text-zinc-600">.</span>
          </a>
          <nav aria-label="Main navigation" className="flex gap-5 sm:gap-8">
            {[
              ["Work", "#projects"],
              ["Stack", "#stack"],
              ["Journey", "#journey"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm text-zinc-500 transition-colors hover:text-zinc-200"
              >
                {label}
              </a>
            ))}
          </nav>
        </header>

        <Hero />
        <BentoGrid />

        <section id="projects" className="scroll-mt-12 border-t border-zinc-900 py-20 sm:py-24">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-600">
                A few things I’m exploring
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
                Selected projects
              </h2>
            </div>
            <span className="hidden font-mono text-xs text-zinc-600 sm:block">
              01 — 04
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((project, index) => (
              <article
                key={project.name}
                className="group rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-6 transition-colors hover:border-zinc-700 hover:bg-zinc-900/60 sm:p-7"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-xs text-zinc-600">
                    0{index + 1}
                  </span>
                  <span className="rounded-full border border-zinc-800 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-zinc-500">
                    {project.label}
                  </span>
                </div>
                <h3 className="flex items-center gap-2 text-xl font-medium tracking-tight text-zinc-100">
                  {project.name}
                  <ArrowUpRight className="size-4 text-zinc-600 transition-colors group-hover:text-zinc-300" />
                </h3>
                <p className="mt-3 min-h-14 text-sm leading-6 text-zinc-500">
                  {project.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-md bg-zinc-800/60 px-2 py-1 font-mono text-[11px] text-zinc-400"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="scroll-mt-12 border-t border-zinc-900 py-20 sm:py-24">
          <div className="mb-10">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-600">
              Tools I reach for
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              Tech stack
            </h2>
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2">
            {techStack.map((category) => (
              <div
                key={category.name}
                className="flex flex-col gap-4 border-t border-zinc-900 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
              >
                <h3 className="min-w-32 font-mono text-xs text-zinc-500">
                  {category.name}
                </h3>
                <ul className="flex flex-wrap gap-2 sm:justify-end">
                  {category.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-md border border-zinc-800 bg-zinc-900/40 px-2.5 py-1.5 text-xs text-zinc-300"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="journey" className="scroll-mt-12 border-t border-zinc-900 py-20 sm:py-24">
          <div className="mb-10">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-600">
              Learning by building
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              Hackathons & open source
            </h2>
          </div>
          <ol className="space-y-0">
            {timeline.map((entry) => (
              <li
                key={entry.title}
                className="grid gap-3 border-t border-zinc-900 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8 sm:py-7"
              >
                <p className="font-mono text-xs text-zinc-600">{entry.date}</p>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-medium text-zinc-200">{entry.title}</h3>
                    <span className="rounded-full border border-zinc-800 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-zinc-500">
                      {entry.type}
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
                    {entry.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <footer className="flex flex-col gap-3 border-t border-zinc-900 py-7 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>Designed and built by {profile.name}.</p>
          <a
            href="#about"
            className="w-fit font-mono transition-colors hover:text-zinc-300"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </main>
  );
}
