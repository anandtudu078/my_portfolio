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
    slug: "nimo",
    title: "Nimo",
    tagline: "A lightweight digital companion concept for turning everyday ideas into organized action.",
    metric: "Ideas → next steps",
    overview:
      "Ideas and small tasks are easy to lose when they live across notes, tabs, and half-remembered plans. Nimo is a digital companion concept centered on quick capture and a calm, useful view of what to do next. The product direction favors a low-friction interface and a simple structure over a heavy productivity system.",
    architectureSummary:
      "Quick-capture interface → typed task and idea model → organization layer → focused action views",
    diagramPath: null,
    bottleneckTitle: "Capturing quickly without losing useful structure",
    bottleneckSolution:
      "Keep initial capture lightweight, then add only the structure needed to make an item actionable. Separating capture from organization avoids slowing down the moment an idea is recorded while still making it useful later.",
    techStack: ["React", "TypeScript", "Product design", "Responsive UI"],
    repoUrl: "https://github.com/anandtudu078/nimo",
    liveUrl: null,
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