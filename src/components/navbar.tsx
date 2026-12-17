"use client";

import Link from "next/link";
import { Search } from "lucide-react";

export default function Navbar() {
  function openCommandMenu() {
    window.dispatchEvent(new Event("portfolio:open-command-menu"));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-6 sm:px-8">
        <Link
          href="/"
          className="shrink-0 font-mono text-xs tracking-widest text-zinc-200 transition-colors hover:text-white"
        >
          ANAND TUDU
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <Link
            href="/#stack"
            className="text-sm text-zinc-500 transition-colors hover:text-zinc-200"
          >
            Stack
          </Link>
          <Link
            href="/#projects"
            className="text-sm text-zinc-500 transition-colors hover:text-zinc-200"
          >
            Projects
          </Link>
          <Link
            href="/#timeline"
            className="text-sm text-zinc-500 transition-colors hover:text-zinc-200"
          >
            Timeline
          </Link>
        </nav>

        <button
          type="button"
          onClick={openCommandMenu}
          aria-label="Open command menu"
          aria-keyshortcuts="Meta+K Control+K"
          className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
        >
          <Search aria-hidden="true" className="size-3.5" />
          <span>⌘K</span>
        </button>
      </div>
    </header>
  );
}