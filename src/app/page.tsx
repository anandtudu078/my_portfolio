import Hero from "@/components/hero";
import BentoGrid from "@/components/bento-grid";
import ProjectsSection from "@/components/projects-section";
import Timeline from "@/components/timeline";
import { profile, techStack } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090B] text-zinc-100">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Hero />
        <BentoGrid />
        <ProjectsSection />
        <Timeline />

        <section id="stack" className="scroll-mt-20 border-t border-zinc-900 py-20 sm:py-24">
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

        <footer className="flex flex-col gap-3 border-t border-zinc-900 py-7 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>Designed and built by {profile.name}.</p>
          <a
            href="#hero"
            className="w-fit font-mono transition-colors hover:text-zinc-300"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </main>
  );
}
