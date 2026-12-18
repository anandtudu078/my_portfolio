import { socialLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-zinc-800/80 py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-5 px-6 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-xs text-zinc-500">ANAND TUDU // DEC 2026</p>
        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-zinc-500 transition-colors hover:text-zinc-200"
            >
              {link.platform}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 transition-colors hover:text-zinc-200"
          >
            Resume ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}