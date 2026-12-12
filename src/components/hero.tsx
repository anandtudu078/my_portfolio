"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  AtSign,
  Check,
  CirclePlay,
  CodeXml,
  Copy,
} from "lucide-react";
import { profile, socialLinks } from "@/lib/data";

const socialIcons = {
  GitHub: CodeXml,
  YouTube: CirclePlay,
  Instagram: AtSign,
};

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyFailed(true);
      setCopied(false);
    }
  }

  const entrance = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.55,
      delay: shouldReduceMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
  });

  return (
    <section
      id="about"
      className="relative flex min-h-[min(760px,calc(100svh-5rem))] flex-col justify-center py-24 sm:py-32"
      aria-labelledby="hero-title"
    >
      <motion.div {...entrance(0)} className="mb-8">
        <div
          aria-label={`${profile.status.label}. ${profile.status.message}`}
          className="inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 font-mono text-xs text-zinc-300"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          {profile.status.label}
        </div>
      </motion.div>

      <motion.p
        {...entrance(0.08)}
        className="mb-4 font-mono text-sm text-zinc-500"
      >
        {profile.location} <span className="px-1 text-zinc-700">/</span>{" "}
        {profile.education}
      </motion.p>

      <motion.h1
        {...entrance(0.14)}
        id="hero-title"
        className="max-w-4xl text-5xl font-semibold tracking-[-0.055em] text-zinc-50 sm:text-7xl lg:text-8xl"
      >
        {profile.name}
        <span className="mt-3 block text-2xl font-medium tracking-[-0.035em] text-zinc-400 sm:text-3xl lg:text-4xl">
          {profile.role}
        </span>
      </motion.h1>

      <motion.p
        {...entrance(0.22)}
        className="mt-7 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8"
      >
        {profile.introduction}
      </motion.p>

      <motion.div
        {...entrance(0.3)}
        className="mt-9 flex flex-wrap items-center gap-3"
      >
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-100 px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300"
          aria-label={copied ? "Email copied" : `Copy email address ${profile.email}`}
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? "Email copied" : "Copy email"}
        </button>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-800 px-4 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
        >
          Get in touch <ArrowUpRight className="size-4" />
        </a>
        {copyFailed && (
          <span role="status" className="basis-full text-sm text-amber-300">
            Clipboard access failed. You can email me at {profile.email}.
          </span>
        )}
      </motion.div>

      <motion.div
        {...entrance(0.38)}
        className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3"
        aria-label="Social links"
      >
        {socialLinks.map((social) => {
          const Icon = socialIcons[social.platform];

          return (
            <a
              key={social.platform}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.platform}: ${social.username}`}
              className="group inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-100"
            >
              <Icon className="size-4" />
              <span>{social.username}</span>
              <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          );
        })}
      </motion.div>

      <a
        href="#projects"
        className="mt-16 inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-zinc-600 transition-colors hover:text-zinc-300"
      >
        Explore selected work <ArrowDown className="size-3.5" />
      </a>
    </section>
  );
}