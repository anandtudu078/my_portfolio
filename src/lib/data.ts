export interface ProfileData {
  name: string;
  role: string;
  education: string;
  location: string;
  email: string;
  status: {
    label: string;
    message: string;
  };
  introduction: string;
}

export interface SocialLink {
  platform: "GitHub" | "YouTube" | "Instagram";
  username: string;
  href: string;
}

export interface TechCategory {
  name: string;
  technologies: string[];
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  label: string;
}

export interface TimelineEntry {
  date: string;
  title: string;
  type: "Hackathon" | "Open source";
  description: string;
}

export interface CommunityHighlight {
  name: string;
  type: "Open source" | "Hackathons";
  description: string;
  href?: string;
}

export const profile: ProfileData = {
  name: "Anand Tudu",
  role: "Full-Stack & AI Systems Engineer",
  education: "3rd-year Computer Science & Engineering student at BIT Sindri",
  location: "Jharkhand, India",
  email: "anand@example.com",
  status: {
    label: "Available for opportunities",
    message: "Open to internships and thoughtful collaborations.",
  },
  introduction:
    "I build useful products at the intersection of full-stack engineering and AI—from polished web experiences to practical voice and automation systems.",
};

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    username: "anandtudu078",
    href: "https://github.com/anandtudu078",
  },
  {
    platform: "YouTube",
    username: "anand tudu",
    href: "https://www.youtube.com/results?search_query=anand+tudu",
  },
  {
    platform: "Instagram",
    username: "code with leo",
    href: "https://www.instagram.com/codewithleo/",
  },
];

export const techStack: TechCategory[] = [
  {
    name: "Frontend",
    technologies: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Backend",
    technologies: ["Python", "C++", "Node.js", "Express", "FastAPI"],
  },
  {
    name: "AI & Agents",
    technologies: ["LLM APIs", "Voice AI", "Autonomous agents"],
  },
  {
    name: "Databases & Infra",
    technologies: ["PostgreSQL", "MongoDB", "Docker", "Git", "Vercel"],
  },
];

export const engineeringFocus = [
  "Autonomous Agent Control Planes",
  "Real-Time Voice AI",
  "Full-Stack Systems",
];

export const communityHighlights: CommunityHighlight[] = [
  {
    name: "Rocket.Chat",
    type: "Open source",
    description: "Real-time collaboration tools built in the open.",
    href: "https://github.com/RocketChat/Rocket.Chat",
  },
  {
    name: "Zulip",
    type: "Open source",
    description: "Topic-based conversations for focused teamwork.",
    href: "https://github.com/zulip/zulip",
  },
  {
    name: "AI & systems hackathons",
    type: "Hackathons",
    description: "Prototyping intelligent systems with a team under time constraints.",
  },
];

export const projects: Project[] = [
  {
    name: "Guardians AI",
    description:
      "An AI-powered safety companion concept designed to make guidance and essential resources easier to reach.",
    technologies: ["AI", "TypeScript", "Next.js"],
    label: "AI for good",
  },
  {
    name: "Leo Voice Agent",
    description:
      "A voice-first assistant exploring more natural, hands-free interactions with AI.",
    technologies: ["Voice AI", "Python", "LLM APIs"],
    label: "Voice systems",
  },
  {
    name: "VertexFlow",
    description:
      "A workflow automation concept for connecting APIs, AI models, and repeatable tasks.",
    technologies: ["Automation", "Node.js", "APIs"],
    label: "Developer tools",
  },
  {
    name: "Nimo",
    description:
      "A lightweight digital companion concept for bringing everyday ideas and tasks into one place.",
    technologies: ["Product design", "React", "TypeScript"],
    label: "Productivity",
  },
];

export const timeline: TimelineEntry[] = [
  {
    date: "2025 — present",
    title: "Building at hackathons",
    type: "Hackathon",
    description:
      "Turning early ideas into focused prototypes, collaborating across roles, and learning to ship under time constraints.",
  },
  {
    date: "2024 — present",
    title: "Growing through open source",
    type: "Open source",
    description:
      "Learning in public, exploring community-led projects, and looking for practical ways to contribute and improve.",
  },
];