"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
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

const waveformWidths = [4, 7, 5, 9, 6, 11, 5, 8, 4, 10, 6, 8, 5, 11, 4, 7, 5, 9, 6, 10, 4, 8, 5, 11, 6, 8, 4, 9];

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: -1000, y: -1000 });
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
      id="hero"
      className="scroll-mt-20 grid grid-cols-1 items-center gap-14 py-20 sm:py-28 lg:min-h-[min(760px,calc(100svh-5rem))] lg:grid-cols-12 lg:gap-10"
      aria-labelledby="hero-title"
    >
      <div className="min-w-0 lg:col-span-7">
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
      </div>

      <motion.div {...entrance(0.36)} className="min-w-0 lg:col-span-5">
        <div
          onMouseMove={(event: MouseEvent<HTMLDivElement>) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            setSpotlight({
              x: event.clientX - bounds.left,
              y: event.clientY - bounds.top,
            });
          }}
          onMouseLeave={() => setSpotlight({ x: -1000, y: -1000 })}
          className="bg-zinc-950/90 border border-zinc-800/90 rounded-2xl p-6 relative overflow-hidden group shadow-2xl ring-1 ring-inset ring-white/[0.06]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-[background] duration-200 ease-out"
            style={{
              background: `radial-gradient(260px circle at ${spotlight.x}px ${spotlight.y}px, rgba(161, 161, 170, 0.11), transparent 72%)`,
            }}
          />

          <div aria-hidden="true">
            <span className="absolute left-4 top-4 z-20 h-3 w-3 border-l border-t border-zinc-500/70" />
            <span className="absolute right-4 top-4 z-20 h-3 w-3 border-r border-t border-zinc-500/70" />
            <span className="absolute bottom-4 left-4 z-20 h-3 w-3 border-b border-l border-zinc-500/70" />
            <span className="absolute bottom-4 right-4 z-20 h-3 w-3 border-b border-r border-zinc-500/70" />
            <div className="absolute left-1/2 top-6 z-20 flex -translate-x-1/2 gap-1.5">
              {Array.from({ length: 13 }, (_, index) => (
                <span key={index} className="h-1.5 w-px bg-zinc-800" />
              ))}
            </div>
            <div className="absolute left-2 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-[3px]">
              {waveformWidths.map((width, index) => (
                <span
                  key={index}
                  className="h-px bg-zinc-700 transition-colors duration-300 group-hover:bg-zinc-500"
                  style={{ width: `${width}px` }}
                />
              ))}
            </div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[17rem]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-zinc-700/80 ring-1 ring-white/10">
              <Image
                src="/avatar.jpg"
                alt="Portrait of Anand Tudu"
                fill
                priority
                sizes="(max-width: 448px) calc(100vw - 6rem), 272px"
                className="object-cover object-top grayscale contrast-105 transition-all duration-500 group-hover:grayscale-0"
              />
            </div>

            <div className="mt-4 flex items-center justify-between rounded-lg border border-zinc-800/80 bg-zinc-900/90 px-3.5 py-2 font-mono text-[11px]">
              <span className="text-zinc-400">ANAND TUDU // 01</span>
              <span className="flex items-center gap-2 text-zinc-300">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                SYS.ONLINE
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}