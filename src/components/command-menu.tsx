"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  CirclePlay,
  CodeXml,
  Copy,
  AtSign,
  FileText,
  FolderKanban,
  Layers3,
  MapPin,
} from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { profile, projects, socialLinks } from "@/lib/data";
import { setMascotPreference, useMascotPreference } from "@/lib/mascot-preference";

const navigationItems = [
  { label: "Introduction", id: "hero", icon: MapPin },
  { label: "Tech stack", id: "stack", icon: Layers3 },
  { label: "Projects", id: "projects", icon: FolderKanban },
  { label: "Timeline", id: "timeline", icon: ArrowUpRight },
];

const socialIcons = {
  GitHub: CodeXml,
  YouTube: CirclePlay,
  Instagram: AtSign,
};

const mascotOptions = [
  { value: "doraemon", label: "Doraemon" },
  { value: "shaun", label: "Shaun the Sheep" },
  { value: "off", label: "Off" },
] as const;

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const mascot = useMascotPreference();
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }

    function handleOpen() {
      setOpen(true);
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("portfolio:open-command-menu", handleOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("portfolio:open-command-menu", handleOpen);
    };
  }, []);

  useEffect(() => {
    if (copyState === "idle") return;

    const timeout = window.setTimeout(() => setCopyState("idle"), 1800);
    return () => window.clearTimeout(timeout);
  }, [copyState]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Portfolio command menu"
      description="Search navigation, projects, actions, and social links."
      className="border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl"
    >
      <Command className="bg-zinc-950 text-zinc-100">
        <CommandInput placeholder="Search the portfolio..." />
        <CommandList>
          <CommandEmpty className="text-zinc-500">No results found.</CommandEmpty>

          <CommandGroup heading="Navigation">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <CommandItem
                  key={item.id}
                  value={`navigation ${item.label} ${item.id}`}
                  onSelect={() => {
                    setOpen(false);
                    router.push(`/#${item.id}`);
                  }}
                >
                  <Icon aria-hidden="true" className="text-zinc-500" />
                  <span>{item.label}</span>
                </CommandItem>
              );
            })}
          </CommandGroup>

          <CommandGroup heading="Projects">
            {projects.map((project) => (
              <CommandItem
                key={project.slug}
                value={`project ${project.title} ${project.slug}`}
                onSelect={() => {
                  setOpen(false);
                  router.push(`/projects/${project.slug}`);
                }}
              >
                <FolderKanban aria-hidden="true" className="text-zinc-500" />
                <span>{project.title}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading="Mascot">
            {mascotOptions.map((option) => (
              <CommandItem
                key={option.value}
                value={`mascot ${option.label} ${option.value}`}
                onSelect={() => {
                  setMascotPreference(option.value);
                  setOpen(false);
                }}
              >
                {mascot === option.value ? (
                  <Check aria-hidden="true" className="text-emerald-400" />
                ) : (
                  <span aria-hidden="true" className="size-4" />
                )}
                <span>{option.label}</span>
                {mascot === option.value && (
                  <span className="ml-auto text-xs text-zinc-500">Selected</span>
                )}
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading="Actions">
            <CommandItem
              value={`copy email ${profile.email}`}
              onSelect={() => void copyEmail()}
            >
              {copyState === "copied" ? (
                <Check aria-hidden="true" className="text-emerald-400" />
              ) : (
                <Copy aria-hidden="true" className="text-zinc-500" />
              )}
              <span>
                {copyState === "copied"
                  ? "Email copied"
                  : copyState === "failed"
                    ? "Could not copy email"
                    : `Copy ${profile.email}`}
              </span>
              {copyState !== "idle" && (
                <span
                  role="status"
                  className={
                    copyState === "copied"
                      ? "ml-auto text-xs text-emerald-400"
                      : "ml-auto text-xs text-amber-300"
                  }
                >
                  {copyState === "copied" ? "Copied" : "Clipboard unavailable"}
                </span>
              )}
            </CommandItem>
            <CommandItem
              value="open resume pdf"
              onSelect={() => {
                window.open("/resume.pdf", "_blank", "noopener,noreferrer");
                setOpen(false);
              }}
            >
              <FileText aria-hidden="true" className="text-zinc-500" />
              <span>Open resume</span>
              <ArrowUpRight aria-hidden="true" className="ml-auto size-3.5 text-zinc-600" />
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading="Socials">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.platform];

              return (
                <CommandItem
                  key={social.platform}
                  value={`social ${social.platform} ${social.username}`}
                  onSelect={() => {
                    window.open(social.href, "_blank", "noopener,noreferrer");
                    setOpen(false);
                  }}
                >
                  <Icon aria-hidden="true" className="text-zinc-500" />
                  <span>{social.platform}</span>
                  <span className="ml-auto text-xs text-zinc-500">
                    {social.username}
                  </span>
                </CommandItem>
              );
            })}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}