"use client";

import { motion, useReducedMotion } from "framer-motion";
import { timeline } from "@/lib/data";

export default function Timeline() {
  const shouldReduceMotion = useReducedMotion();
  const entryVariants = {
    hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.4,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <motion.section
      id="timeline"
      aria-labelledby="timeline-title"
      className="scroll-mt-20 border-t border-zinc-900 py-20 sm:py-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1 },
        },
      }}
    >
      <div className="mb-10">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-600">
          Learning by building
        </p>
        <h2
          id="timeline-title"
          className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl"
        >
          Engineering timeline
        </h2>
      </div>

      <ol className="relative space-y-8 pl-10">
        <span
          aria-hidden="true"
          className="absolute bottom-1 left-[5px] top-1 border-l border-zinc-800"
        />
        {timeline.map((entry) => (
          <motion.li
            key={`${entry.date}-${entry.title}`}
            variants={entryVariants}
            className="relative min-w-0"
          >
            <span
              aria-hidden="true"
              className="absolute -left-10 top-1 size-3 rounded-sm border border-zinc-600 bg-[#09090B]"
            />
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] text-zinc-600">
                {entry.date}
              </span>
              <span className="rounded-full border border-zinc-800 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-zinc-400">
                {entry.type}
              </span>
            </div>
            <h3 className="mt-2 text-base font-medium text-zinc-200">
              {entry.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-zinc-500">
              {entry.organization}
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
              {entry.description}
            </p>
          </motion.li>
        ))}
      </ol>
    </motion.section>
  );
}