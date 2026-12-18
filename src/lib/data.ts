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
  slug: string;
  title: string;
  tagline: string;
  metric: string;
  overview: string;
  architectureSummary: string;
  diagramPath: string | null;
  bottleneckTitle: string;
  bottleneckSolution: string;
  techStack: string[];
  repoUrl: string;
  liveUrl: string | null;
}

export interface TimelineEntry {
  date: string;
  title: string;
  type: "Engineering" | "Hackathon" | "Open source";
  organization: string;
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
    technologies: [
      "Python",
      "C++",
      "Node.js",
      "Express",
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "Workflow automation",
      "Security tooling",
      "Endpoint analysis",
      "Environment checks",
      "Release automation",
      "Repository analysis",
      "Risk assessment",
    ],
  },
  {
    name: "AI & Agents",
    technologies: [
      "LLM APIs",
      "Voice AI",
      "Autonomous agents",
      "Google GenAI",
      "Safety workflows",
      "Speech processing",
    ],
  },
  {
    name: "Database & Infra",
    technologies: [
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Git",
      "Vercel",
      "Prisma",
      "Supabase",
      "Hugging Face Spaces",
    ],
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
    name: "Lablab.ai Hackathons",
    type: "Hackathons",
    description:
      "Participating in Lablab.ai hackathons, shipping AI developer tools including Safe-to-Touch for the IBM Bob 2.0 Hackathon, and building voice AI agents.",
  },
  {
    name: "Condense Hackathon",
    type: "Hackathons",
    description:
      "Participating in the Condense Hackathon and building real-time, systems-focused engineering prototypes.",
  },
];

export const projects: Project[] = [
  {
    slug: "guardians-ai",
    title: "Guardians AI",
    tagline: "A safety-first AI companion that connects people with practical guidance and support resources.",
    metric: "Guidance → resources",
    overview:
      "Finding relevant safety guidance can mean navigating fragmented information at a stressful moment. Guardians AI is a concept for a clear, supportive entry point: understand what someone is asking, offer concise next steps, and make trusted resources easy to reach. It is designed to support access to information, not replace emergency services or professional advice.",
    architectureSummary:
      "Web client → request validation → safety-aware AI orchestration → curated resource links",
    diagramPath: null,
    bottleneckTitle: "Making AI guidance safe to act on",
    bottleneckSolution:
      "Keep the assistant's role narrow: pair concise responses with curated resource links, make urgent-help paths prominent, and avoid presenting generated guidance as a substitute for qualified support.",
    techStack: ["Next.js", "TypeScript", "LLM APIs", "Safety workflows"],
    repoUrl: "https://github.com/anandtudu078/guardians-ai",
    liveUrl: null,
  },
  {
    slug: "leo-voice-agent",
    title: "Leo Voice Agent",
    tagline: "A voice-first assistant concept for more natural, hands-free interactions with AI.",
    metric: "Voice-first interaction",
    overview:
      "Typing is not always the most natural way to work with an assistant. Leo Voice Agent explores a conversational interface that can capture speech, interpret a request, and respond in a way that feels direct and easy to follow. The system is organized as distinct speech, agent, and response stages so each part can be tuned independently.",
    architectureSummary:
      "Microphone → speech recognition → agent and tool routing → response generation → speech output",
    diagramPath: null,
    bottleneckTitle: "Keeping voice turns responsive and coherent",
    bottleneckSolution:
      "Treat a conversation turn as a pipeline with clear boundaries between recognition, reasoning, and speech output. That separation makes delays easier to locate and lets the experience provide useful feedback while a response is being prepared.",
    techStack: ["Python", "Voice AI", "LLM APIs", "Speech processing"],
    repoUrl: "https://github.com/anandtudu078/leo-voice-agent",
    liveUrl: null,
  },
  {
    slug: "vertexflow",
    title: "VertexFlow",
    tagline: "A workflow automation concept for composing APIs, AI models, and repeatable tasks.",
    metric: "Composable workflows",
    overview:
      "Small automations become difficult to maintain when integrations and AI calls are scattered across one-off scripts. VertexFlow is a developer-tool concept for describing repeatable workflows as connected steps, then making each run easier to understand and improve. Its focus is composability: connect capabilities without hiding what happened during execution.",
    architectureSummary:
      "Workflow definition → validated execution plan → API and AI steps → run status and trace",
    diagramPath: null,
    bottleneckTitle: "Orchestrating unreliable external calls",
    bottleneckSolution:
      "Model integrations as explicit workflow steps with clear inputs, outputs, and run status. This gives failures a visible boundary, supports deliberate retry and timeout behavior, and makes a workflow's progress easier to inspect.",
    techStack: ["TypeScript", "Node.js", "REST APIs", "Workflow automation"],
    repoUrl: "https://github.com/anandtudu078/vertexflow",
    liveUrl: null,
  },
  {
    slug: "safeship",
    title: "SafeShip",
    tagline:
      "A pre-deployment security layer that helps protect modern and no-code apps before release.",
    metric: "Safer pre-deploys",
    overview:
      "Modern and no-code applications can move quickly, but exposed endpoints, environment configuration mistakes, and missed release checks create avoidable risk. SafeShip is a security and pre-deployment protection layer that checks these areas before a deployment, surfaces actionable findings, and supports automated release checks. It is designed to add a preventive checkpoint without replacing a dedicated security review.",
    architectureSummary:
      "Application and deployment inputs → endpoint and environment checks → actionable findings → automated release gate",
    diagramPath: null,
    bottleneckTitle: "Finding exposure without slowing releases",
    bottleneckSolution:
      "Run focused checks in the pre-deployment path, report findings with clear context, and provide an explicit release-check result so teams can address risk within their existing deployment workflow.",
    techStack: ["Security tooling", "Endpoint analysis", "Environment checks", "Release automation"],
    repoUrl: "https://github.com/anandtudu078/safeship",
    liveUrl: null,
  },
  {
    slug: "warmpath-india",
    title: "WarmPath India",
    tagline:
      "A warm-intro intelligence platform connecting builders with relevant engineering contacts through proof of work.",
    metric: "Proof of work → warm intros",
    overview:
      "Cold outreach is difficult when builders have little context for who might be relevant to contact. WarmPath India is a full-stack platform that syncs GitHub proof-of-work and uses it to match builders with relevant engineering contacts, supporting both cold outreach and warmer introductions. The application is built with Next.js, TypeScript, Prisma, and Supabase PostgreSQL.",
    architectureSummary:
      "GitHub proof-of-work sync → builder profiles and contact data → relevance matching → outreach workspace",
    diagramPath: null,
    bottleneckTitle: "Turning public work into relevant connections",
    bottleneckSolution:
      "Use synced GitHub projects and activity as concrete signals about a builder's interests, then connect those signals to engineering contacts so outreach can start with useful context rather than a generic message.",
    techStack: ["Next.js", "TypeScript", "Prisma", "Supabase", "PostgreSQL"],
    repoUrl: "https://github.com/anandtudu078/warmpath-india",
    liveUrl: null,
  },
  {
    slug: "safe-to-touch",
    title: "Should I Touch This? (Safe-to-Touch)",
    tagline:
      "A pre-flight Git repository audit that reveals risk and blast radius before you modify an unfamiliar codebase.",
    metric: "Repository blast-radius scan",
    overview:
      "Changing an unfamiliar repository can affect critical files and dependencies far beyond the first edit. Should I Touch This? (Safe-to-Touch) audits a Git repository before developers modify it, highlighting risk signals and potential blast radius to support a more informed pre-flight decision. The tool is deployed on Hugging Face Spaces.",
    architectureSummary:
      "Git repository → structure and change-risk signals → blast-radius analysis → pre-flight risk report",
    diagramPath: null,
    bottleneckTitle: "Understanding downstream impact before the first edit",
    bottleneckSolution:
      "Inspect repository structure and relationships before changes begin, then present the findings as a concise risk and blast-radius report so developers can identify critical areas and plan safer modifications.",
    techStack: ["Git", "Repository analysis", "Risk assessment", "Hugging Face Spaces"],
    repoUrl: "https://github.com/anandtudu078/safe-to-touch",
    liveUrl: "https://huggingface.co/spaces/anandtudu078/safe-to-touch",
  },
];

export function getProjectsForTechnology(technology: string): Project[] {
  const normalizedTechnology = technology.trim().toLowerCase();
  if (!normalizedTechnology) return [];

  return projects.filter((project) =>
    project.techStack.some(
      (projectTechnology) => projectTechnology.trim().toLowerCase() === normalizedTechnology,
    ),
  );
}

export const timeline: TimelineEntry[] = [
  {
    date: "Current focus",
    title: "Building full-stack & AI systems",
    type: "Engineering",
    organization: "Independent engineering",
    description:
      "Building useful products across full-stack engineering, AI systems, voice interfaces, and automation.",
  },
  {
    date: "2025 — present",
    title: "Lablab.ai Hackathons",
    type: "Hackathon",
    organization: "Lablab.ai · IBM Bob 2.0",
    description:
      "Shipping AI developer tools including Safe-to-Touch for IBM Bob 2.0 and building voice AI agents.",
  },
  {
    date: "2025 — present",
    title: "Condense Hackathon",
    type: "Hackathon",
    organization: "Condense",
    description:
      "Participating in the Condense Hackathon and building real-time, systems-focused engineering prototypes.",
  },
  {
    date: "2024 — present",
    title: "Growing through open source",
    type: "Open source",
    organization: "Rocket.Chat · Zulip",
    description:
      "Exploring community-led collaboration projects and practical ways to contribute and improve.",
  },
];