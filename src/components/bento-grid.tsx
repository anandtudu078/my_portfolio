"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  AtSign,
  Braces,
  Code2,
  CirclePlay,
  Database,
  Layers3,
  Orbit,
  Server,
} from "lucide-react";
import {
  communityHighlights,
  engineeringFocus,
  socialLinks,
  techStack,
} from "@/lib/data";

const categoryIcons = [Code2, Server, Orbit, Database];

function categoryId(category: string) {
  return `tech-tab-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export default function BentoGrid() {
  const [activeCategory, setActiveCategory] = useState(techStack[0].name);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();
  const selectedCategory =
    techStack.find((category) => category.name === activeCategory) ?? techStack[0];
  const creatorLinks = socialLinks.filter(
    (social) => social.platform === "YouTube" || social.platform === "Instagram",
  );

  const revealVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };
  const cardVariants = {
    hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" as const },
    },
  };

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % techStack.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + techStack.length) % techStack.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = techStack.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      setActiveCategory(techStack[nextIndex].name);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <motion.section
      aria-labelledby="bento-title"
      className="scroll-mt-12 border-t border-zinc-900 py-16 sm:py-20"
      initial={shouldReduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={revealVariants}
    >
      <div className="mb-7">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-600">
          A little about how I build
        </p>
        <h2
          id="bento-title"
          className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl"
        >
          Systems, tools & community
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <motion.article
          variants={cardVariants}
          className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6 md:col-span-2"
          aria-labelledby="tech-matrix-title"
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-xs text-zinc-600">01 / TOOLKIT</p>
              <h3 id="tech-matrix-title" className="text-lg font-medium text-zinc-100">
                Tech stack matrix
              </h3>
            </div>
            <Layers3 aria-hidden="true" className="size-5 text-zinc-500" />
          </div>

          <div
            role="tablist"
            aria-label="Technology categories"
            className="mb-5 flex flex-wrap gap-2"
          >
            {techStack.map((category, index) => {
              const Icon = categoryIcons[index];
              const isSelected = category.name === activeCategory;

              return (
                <button
                  key={category.name}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={categoryId(category.name)}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="tech-category-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveCategory(category.name)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 ${
                    isSelected
                      ? "border-zinc-600 bg-zinc-800 text-zinc-100"
                      : "border-zinc-800 bg-zinc-950/40 text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <Icon aria-hidden="true" className="size-3.5" />
                  {category.name}
                </button>
              );
            })}
          </div>

          <div
            id="tech-category-panel"
            role="tabpanel"
            aria-labelledby={categoryId(selectedCategory.name)}
            tabIndex={0}
            className="min-h-24 rounded-xl border border-zinc-800/80 bg-zinc-950/40 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
          >
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wide text-zinc-600">
              {selectedCategory.name}
            </p>
            <ul className="flex flex-wrap gap-2">
              {selectedCategory.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 font-mono text-xs text-zinc-300"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>

        <motion.article
          variants={cardVariants}
          className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6"
          aria-labelledby="engineering-focus-title"
        >
          <div className="mb-5">
            <p className="mb-2 font-mono text-xs text-zinc-600">02 / FOCUS</p>
            <h3 id="engineering-focus-title" className="text-lg font-medium text-zinc-100">
              Engineering focus
            </h3>
          </div>
          <ul className="space-y-3">
            {engineeringFocus.map((focus, index) => (
              <li key={focus} className="flex items-start gap-3 text-sm text-zinc-400">
                <span className="mt-0.5 font-mono text-[11px] text-zinc-600">
                  0{index + 1}
                </span>
                <span>{focus}</span>
              </li>
            ))}
          </ul>
        </motion.article>

        <motion.article
          variants={cardVariants}
          className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6"
          aria-labelledby="community-title"
        >
          <div className="mb-5">
            <p className="mb-2 font-mono text-xs text-zinc-600">03 / COMMUNITY</p>
            <h3 id="community-title" className="break-words text-lg font-medium text-zinc-100">
              Lablab.ai, Condense &amp; open source
            </h3>
          </div>
          <ul className="space-y-4">
            {communityHighlights.map((highlight) => (
              <li
                key={highlight.name}
                className="border-t border-zinc-800/80 pt-3 first:border-0 first:pt-0"
              >
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-medium text-zinc-200">
                    {highlight.href ? (
                      <a
                        href={highlight.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-white"
                      >
                        {highlight.name}
                        <ArrowUpRight aria-hidden="true" className="size-3 text-zinc-500" />
                      </a>
                    ) : (
                      highlight.name
                    )}
                  </h4>
                  <span className="font-mono text-[10px] uppercase tracking-wide text-zinc-600">
                    {highlight.type}
                  </span>
                </div>
                <p className="text-xs leading-5 text-zinc-500">{highlight.description}</p>
              </li>
            ))}
          </ul>
        </motion.article>

        <motion.article
          variants={cardVariants}
          className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6 md:col-span-2"
          aria-labelledby="build-public-title"
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-xs text-zinc-600">04 / IN THE OPEN</p>
              <h3 id="build-public-title" className="text-lg font-medium text-zinc-100">
                Build in public
              </h3>
            </div>
            <Braces aria-hidden="true" className="size-5 text-zinc-500" />
          </div>

          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-zinc-800/80 pb-3 font-mono text-[11px] text-zinc-600">
              <span>~/creator.channels</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                CONNECTED
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {creatorLinks.map((social) => {
                const Icon = social.platform === "YouTube" ? CirclePlay : AtSign;

                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-lg border border-zinc-800/80 bg-zinc-900/40 px-3.5 py-3 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
                    aria-label={`${social.platform}: ${social.username}`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon aria-hidden="true" className="size-4 shrink-0 text-zinc-500" />
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] text-zinc-600">
                          {social.platform.toLowerCase()}
                        </span>
                        <span className="mt-0.5 block truncate text-sm text-zinc-300">
                          {social.username}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-zinc-600 transition-colors group-hover:text-zinc-300"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.article>
      </div>
    </motion.section>
  );
}