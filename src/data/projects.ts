/**
 * EDIT HERE: Project portfolio — categories and project cards.
 * Set `featured: true` on up to a few items to show on the home page.
 */

import type { Project, ProjectCategoryDef } from "./types";

export const projectCategories: ProjectCategoryDef[] = [
  { id: "systems", label: "Systems" },
  { id: "product", label: "Product" },
  { id: "ai", label: "AI / ML" },
  { id: "tooling", label: "Tooling" },
];

export const projects: Project[] = [
  {
    id: "leetdesign",
    title: "LeetDesign",
    featured: true,
    category: "systems",
    summary:
      "Interactive system-design simulator for modeling scalability, fault tolerance, and architectural trade-offs through executable service and workload models.",
    problem:
      "System design concepts are hard to internalize from static diagrams alone; engineers need hands-on models of load, failure, and scaling behavior.",
    stack: ["TypeScript", "React", "Node.js", "Kafka", "Redis", "Neo4j", "WebSockets"],
    impact:
      "Turns abstract design patterns into runnable simulations teams can stress-test before production.",
    links: [{ label: "GitHub", href: "https://github.com/Oblivion-Labs-Dev/Leetdesign" }],
  },
  {
    id: "financeos",
    title: "FinanceOS",
    featured: true,
    category: "ai",
    summary:
      "AI-powered financial intelligence platform combining deterministic processing with LLM-assisted reasoning for explainable insights and recommendations.",
    problem:
      "Personal finance tools often hide their logic or over-trust opaque models; users need transparent, actionable guidance.",
    stack: ["TypeScript", "React", "Node.js", "LLM APIs", "Progressive Web App"],
    impact:
      "Transforms raw transactions into explainable insights with a hybrid deterministic + LLM pipeline.",
    links: [
      { label: "Live", href: "https://finance-os-lilac.vercel.app" },
      { label: "GitHub", href: "https://github.com/Oblivion-Labs-Dev/FinanceOS" },
    ],
  },
  {
    id: "careeros",
    title: "CareerOS",
    featured: true,
    category: "ai",
    summary:
      "AI-powered career operating system. Its first module, ApplyPilot, is a Chrome extension and backend for job-application autofill, résumé attachment, cover letters and application tracking.",
    problem:
      "Every job application repeats the same forms; tools that autofill them rarely learn new fields or keep a record of what was sent.",
    stack: ["TypeScript", "Next.js", "Chrome MV3", "FastAPI", "Python", "Zod"],
    impact:
      "Learns unknown form fields over time and keeps applications, résumés and cover letters in one dashboard.",
    links: [{ label: "GitHub", href: "https://github.com/Oblivion-Labs-Dev/CareerOS" }],
  },
  {
    id: "arsenal-tooling",
    title: "Arsenal",
    featured: true,
    category: "tooling",
    summary:
      "Developer-tooling platform for project scaffolding, workflow automation, and context-efficient coding workflows.",
    problem:
      "Repeated setup, validation, and context assembly slow down every new service and experiment.",
    stack: ["TypeScript", "Node.js", "Monorepo", "CLI", "Workflow Automation"],
    impact:
      "Standardizes scaffolding and agent context so new projects start with structure, not boilerplate hunting.",
    links: [{ label: "GitHub", href: "https://github.com/Oblivion-Labs-Dev/Arsenal" }],
  },
  {
    id: "ad-infinitum",
    title: "Ad-infinitum",
    featured: true,
    category: "systems",
    summary:
      "Linux filesystem research exploring F2FS garbage-collection policies through kernel instrumentation, benchmarking, and latency optimization.",
    problem:
      "Flash-friendly filesystems trade write amplification against read latency; GC policy choices need empirical validation.",
    stack: ["C", "Linux Kernel", "F2FS", "Benchmarking", "Performance Analysis"],
    impact:
      "Characterized GC behavior under realistic workloads to inform latency and wear trade-offs.",
    links: [{ label: "GitHub", href: "https://github.com/amsborse/Ad-infinitum" }],
  },
  {
    id: "domus",
    title: "Domus",
    featured: false,
    category: "product",
    summary:
      "Lightweight family hub for shared calendars, time-booking, health & lifestyle trackers, and household lists with role-based permissions.",
    problem:
      "Households juggle fragmented calendars, shopping lists, and routines across tools not built for shared privacy.",
    stack: ["TypeScript", "React", "Permissions", "Local-first"],
    impact:
      "Unifies day-to-day family coordination into one calm workspace with clear role boundaries.",
    links: [{ label: "GitHub", href: "https://github.com/Oblivion-Labs-Dev/Domus" }],
  },
  {
    id: "agent-skills",
    title: "AgentSkills",
    featured: false,
    category: "tooling",
    summary:
      "Shared, version-controlled agent skills for Claude Code, Codex, OpenCode, and Cursor — installed and synced from a single source of truth.",
    problem:
      "Multi-CLI coding workflows drift quickly when prompts, guardrails, and review skills live separately per tool.",
    stack: ["JavaScript", "CLI", "Claude Code", "Codex", "Cursor"],
    impact:
      "Keeps coding-agent workflows reproducible, audited, and synchronized across every harness.",
    links: [{ label: "GitHub", href: "https://github.com/amsborse/AgentSkills" }],
  },
  {
    id: "invisible-loops",
    title: "Invisible Loops",
    featured: false,
    category: "product",
    summary:
      "An editorial reading platform where concept-heavy essays unfold visually, scene by scene.",
    problem:
      "Dense psychological and systems essays often feel like walls of text that flatten pacing and insight.",
    stack: ["TypeScript", "React", "Editorial Design", "Motion"],
    impact: "Turns long-form essays into interactive visual narratives with calm reading rhythm.",
    links: [
      { label: "Live", href: "https://invisible-loops.vercel.app" },
      { label: "GitHub", href: "https://github.com/amsborse/InvisibleLoops" },
    ],
  },
  {
    id: "thought-loop-explorer",
    title: "Thought Loop Explorer",
    featured: false,
    category: "product",
    summary:
      "An interactive skill-tree canvas mapping emotions, thought loops, and CBT/ACT patterns.",
    problem:
      "Seeing how triggers connect to recurring thoughts and habits is hard inside linear journals.",
    stack: ["TypeScript", "React Flow", "Data Visualization"],
    impact: "Makes cognitive patterns inspectable as an interactive node graph.",
    links: [{ label: "GitHub", href: "https://github.com/amsborse/Thought-Loop-Explorer" }],
  },
  {
    id: "karma-simulator",
    title: "Karma Simulator",
    featured: false,
    category: "product",
    summary:
      "A cognitive-signature visualizer that maps behavioral traits as a living identity graph.",
    problem:
      "Abstract behavioral frameworks are easier to reflect on when tradeoffs and feedback loops are visible.",
    stack: ["TypeScript", "Canvas", "Simulation"],
    impact: "Renders trait relationships dynamically to surface recurring feedback dynamics.",
    links: [{ label: "GitHub", href: "https://github.com/amsborse/KarmaSimulator" }],
  },
  {
    id: "life-dashboard",
    title: "Orbit (Life Dashboard)",
    featured: false,
    category: "product",
    summary:
      "A calm, local-first personal operating system for focus, goals, energy, and reflection.",
    problem:
      "Most productivity apps optimize for streak pressure instead of steady clarity and ownership of personal data.",
    stack: ["TypeScript", "Local-first", "Dashboard"],
    impact: "Keeps daily priorities and reflection grounded locally with zero cloud lock-in.",
    links: [{ label: "GitHub", href: "https://github.com/amsborse/Life-Dashboard" }],
  },
  {
    id: "cosmic-ui",
    title: "Cosmic UI",
    featured: false,
    category: "tooling",
    summary:
      "Premium interactive UI components designed to feel responsive, tactile, and alive without visual noise.",
    problem:
      "Reusable interface primitives often trade physical feel and motion restraint for generic templates.",
    stack: ["TypeScript", "React", "Motion", "UI Components"],
    impact: "Provides high-craft interactive patterns reused across personal experiments and apps.",
    links: [{ label: "GitHub", href: "https://github.com/amsborse/cosmic-ui" }],
  },
];
