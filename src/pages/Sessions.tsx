import { useState } from "react";
import { Seo } from "@/components/Seo";
import "./sessions.css";

type SystemKey = "vishwakarma" | "kriya" | "manthan" | "careeros" | "swadhyay";
type SessionCategory = "all" | "ai" | "clarity" | "quick";

interface PipelineNode {
  label: string;
  sub: string;
  active?: boolean;
}

interface SystemSpec {
  name: string;
  role: string;
  status: string;
  nodes: PipelineNode[];
  desc: string;
  stack: string[];
}

interface SessionItem {
  id: string;
  category: Exclude<SessionCategory, "all">;
  featured?: boolean;
  type: string;
  duration: string;
  title: string;
  sub: string;
  thumb?: string;
  path: string;
}

const TOPMATE = "https://topmate.io/akshayborse";

const SYSTEMS: Record<SystemKey, SystemSpec> = {
  vishwakarma: {
    name: "Vishwakarma",
    role: "Observability & Budget",
    status: "Observability & Budget Layer",
    nodes: [
      { label: "Agent Runs", sub: "Sutra / Kriya" },
      { label: "Secret Scrubber", sub: "Pre-persistence" },
      { label: "Artha Accounting", sub: "Token & Cost Guard", active: true },
      { label: "Deterministic Export", sub: "JSON / Audit Trail" },
    ],
    desc: "Cross-repo observability and cost governance across autonomous agent runs. Every run scrubs credentials before persistence and accounts token spend deterministically.",
    stack: ["TypeScript", "Node.js", "Pre-write Redaction", "Artha Ledger"],
  },
  kriya: {
    name: "Kriya",
    role: "Autonomous Coding Fleet",
    status: "Autonomous Overnight Coding Fleet",
    nodes: [
      { label: "Task Ledger", sub: "Priority Queue" },
      { label: "Isolated Branch", sub: "Per-task Worktree" },
      { label: "Worker Loop", sub: "Codex / Claude / AGY", active: true },
      { label: "Judge Pass", sub: "Second-model Diff QA" },
    ],
    desc: "Keeps multi-agent coding tasks moving asynchronously on isolated branches, followed by an independent second-pass review gate before merge.",
    stack: ["Git Worktrees", "Multi-CLI Orchestration", "LLM-as-Judge", "Tmux"],
  },
  manthan: {
    name: "Manthan",
    role: "Research Chronicle",
    status: "Research Synthesis & Chronicle",
    nodes: [
      { label: "Topic Signals", sub: "Web & Docs" },
      { label: "Fixture Validation", sub: "Isolated Test DB" },
      { label: "Editorial Pipeline", sub: "Verified Claims", active: true },
      { label: "Chronicle Dispatch", sub: "Web + Email Edge" },
    ],
    desc: "Research and publishing engine built on fixture replay and strict citation checks, rendering calm editorial publications across web and email.",
    stack: ["React", "Cloudflare Workers", "Fixture Replay", "Email HTML"],
  },
  careeros: {
    name: "CareerOS",
    role: "Extension + FastAPI",
    status: "ApplyPilot Chrome MV3 + FastAPI",
    nodes: [
      { label: "Chrome MV3", sub: "DOM Field Mapper" },
      { label: "FastAPI Core", sub: "Structured Corpus" },
      { label: "Self-Learning Map", sub: "Reuse Confirmed Fields", active: true },
      { label: "Tracker Sync", sub: "Application State" },
    ],
    desc: "Pairs a Chrome MV3 extension with a FastAPI backend to map application forms, tailor resumes against structured history, and learn from edits.",
    stack: ["Next.js", "Chrome MV3", "FastAPI", "Python"],
  },
  swadhyay: {
    name: "Swadhyay",
    role: "Personal Intelligence",
    status: "Personal & Email Intelligence",
    nodes: [
      { label: "Mail Ingestion", sub: "Thread Extraction" },
      { label: "Eval Harness", sub: "Accuracy Checks" },
      { label: "Signal Classifier", sub: "Actionable Summaries", active: true },
      { label: "Optical Glass UI", sub: "Clean Inspector" },
    ],
    desc: "Extracts real commitments, offers, and follow-ups from dense inbox threads with deterministic evaluation suites guarding quality.",
    stack: ["TypeScript", "Browser Extension", "Eval Harnesses", "REST API"],
  },
};

const SYSTEM_ORDER: SystemKey[] = ["vishwakarma", "kriya", "manthan", "careeros", "swadhyay"];

const SESSIONS: SessionItem[] = [
  {
    id: "2454191",
    category: "ai",
    featured: true,
    type: "Video call",
    duration: "45 min",
    title: "AI Agent Systems & Architecture",
    sub: "Build real multi-agent workflows and MCP tools",
    thumb: "thumb-ai-agents.jpg",
    path: "2454191",
  },
  {
    id: "2454137",
    category: "clarity",
    featured: true,
    type: "Video call",
    duration: "45 min",
    title: "1:1 Clarity Session",
    sub: "Work through overthinking, AI anxiety, or a career fork",
    thumb: "thumb-clarity.jpg",
    path: "2454137",
  },
  {
    id: "2454143",
    category: "clarity",
    type: "Video call",
    duration: "45 min",
    title: "Talk It Out",
    sub: "An honest conversation with a friend or early mentor",
    thumb: "thumb-friend.jpg",
    path: "2454143",
  },
  {
    id: "2030387",
    category: "quick",
    type: "Video call · 5.0",
    duration: "15 min",
    title: "Discovery Call",
    sub: "Quick intro to see which session fits",
    thumb: "thumb-clarity.jpg",
    path: "2030387",
  },
  {
    id: "2454121",
    category: "ai",
    type: "Video call",
    duration: "45 min",
    title: "Coding Interview Mock",
    sub: "Live DSA problem, edge cases, and direct feedback",
    thumb: "thumb-engineering.jpg",
    path: "2454121",
  },
  {
    id: "2454123",
    category: "ai",
    type: "Video call",
    duration: "45 min",
    title: "System Design Mock",
    sub: "HLD or LLD mock on scale, tradeoffs, and clarity",
    thumb: "thumb-engineering.jpg",
    path: "2454123",
  },
  {
    id: "2454122",
    category: "ai",
    type: "Video call",
    duration: "45 min",
    title: "Behavioral Interview Prep",
    sub: "Sharpen your stories for senior and Big Tech rounds",
    thumb: "thumb-engineering.jpg",
    path: "2454122",
  },
  {
    id: "2030382",
    category: "quick",
    type: "Priority DM",
    duration: "2-day reply",
    title: "Ask me anything",
    sub: "Send a question, get a written reply within 2 days",
    path: "2030382/pay",
  },
];

const FAQS = [
  [
    "Which session should I book first?",
    "Book the 15-min Discovery Call for a quick intro. Pick AI Agent Systems & Architecture for hands-on agent workflows, 1:1 Clarity Session for overthinking or career forks, or Talk It Out for an open conversation about life and work.",
  ],
  [
    "Is Clarity Session or Talk It Out therapy or life coaching?",
    "No. Think of it as sitting down with a thoughtful friend or early mentor who has worked at Amazon and Microsoft and navigated tough transitions. No scripts, no preaching, just honest questions.",
  ],
  [
    "Do I need to prepare anything before the call?",
    "For AI architecture or mock interviews, bring a diagram, target role, or project story to pressure-test. For Clarity or Talk It Out, no prep is needed; write one plain sentence in the booking box.",
  ],
];

function PipelineDiagram({ nodes }: { nodes: PipelineNode[] }) {
  const totalW = 24 + nodes.length * 152 + (nodes.length - 1) * 32;
  return (
    <svg
      viewBox={`0 0 ${totalW} 90`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="System pipeline diagram"
      className="h-auto w-full min-w-[540px]"
    >
      {nodes.map((node, idx) => {
        const x = 12 + idx * 184;
        return (
          <g key={node.label}>
            <rect
              x={x}
              y={16}
              width={152}
              height={58}
              rx={8}
              fill={node.active ? "var(--color-surface-mid)" : "var(--color-surface)"}
              stroke={node.active ? "var(--color-accent)" : "var(--color-border)"}
              strokeWidth={1.25}
            />
            <text
              x={x + 14}
              y={40}
              fill={node.active ? "var(--color-accent)" : "var(--color-ink)"}
              fontFamily="var(--font-sans)"
              fontSize={12.5}
              fontWeight={600}
            >
              {node.label}
            </text>
            <text
              x={x + 14}
              y={58}
              fill="var(--color-ink-muted)"
              fontFamily="var(--font-mono)"
              fontSize={10.5}
            >
              {node.sub}
            </text>
            {idx < nodes.length - 1 && (
              <>
                <line
                  x1={x + 152}
                  y1={45}
                  x2={x + 180}
                  y2={45}
                  stroke="var(--color-border)"
                  strokeWidth={1.25}
                />
                <polygon
                  points={`${x + 178},41.5 ${x + 184},45 ${x + 178},48.5`}
                  fill="var(--color-ink-muted)"
                />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function SessionCard({ item, hero }: { item: SessionItem; hero?: boolean }) {
  const src = item.thumb ? `/sessions-assets/${item.thumb}` : undefined;
  return (
    <a
      href={`${TOPMATE}/${item.path}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`s-card ${hero ? "grid overflow-hidden sm:grid-cols-[150px_1fr]" : "flex flex-col justify-between p-5"}`}
    >
      {hero ? (
        <>
          <div className="bg-[#0E1115]">
            {src && (
              <img
                src={src}
                alt={item.title}
                width={300}
                height={300}
                className="h-44 w-full object-cover sm:h-full"
              />
            )}
          </div>
          <div className="flex flex-col justify-between p-5">
            <div>
              <div className="flex justify-between font-mono text-[11px] text-[var(--color-ink-muted)]">
                <span>{item.type}</span>
                <span>{item.duration}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-[var(--color-ink)]">{item.title}</h3>
              <p className="mt-1.5 text-sm text-[var(--color-body)]">{item.sub}</p>
            </div>
            <div className="s-foot">
              <span className="font-semibold uppercase text-[var(--color-ink)]">Free</span>
              <span className="text-[var(--color-accent)]">Book &rarr;</span>
            </div>
          </div>
        </>
      ) : (
        <>
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                  {item.type} &middot; {item.duration}
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-[var(--color-ink)]">
                  {item.title}
                </h3>
              </div>
              {src && (
                <img
                  src={src}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-lg border border-[var(--color-border)] object-cover"
                />
              )}
            </div>
            <p className="mt-2 text-sm text-[var(--color-body)]">{item.sub}</p>
          </div>
          <div className="s-foot">
            <span className="font-semibold uppercase text-[var(--color-ink)]">Free</span>
            <span className="text-[var(--color-accent)]">Book &rarr;</span>
          </div>
        </>
      )}
    </a>
  );
}

export default function SessionsPage() {
  const [activeSystem, setActiveSystem] = useState<SystemKey>("vishwakarma");
  const [filter, setFilter] = useState<SessionCategory>("all");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const sys = SYSTEMS[activeSystem];
  const filtered = filter === "all" ? SESSIONS : SESSIONS.filter((s) => s.category === filter);
  const featured = filter === "all" ? filtered.filter((s) => s.featured) : [];
  const compact = filter === "all" ? filtered.filter((s) => !s.featured) : filtered;

  return (
    <>
      <Seo
        title="1:1 Sessions | AI Agent Systems, Interviews & Clarity"
        description="Book free 1:1 sessions with Akshay Borse (Senior AI Engineer at Microsoft, ex-Amazon) on multi-agent AI architecture, senior engineering interviews, or career clarity."
        path="/sessions"
        image="https://amsborse.com/sessions-assets/hero-prism.jpg"
      />

      <div className="page-top pb-20">
        <section className="s-sec pt-8">
          <div className="s-wrap grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="s-eyebrow">Microsoft US &middot; Ex-Amazon &middot; Pacific Time</p>
              <h1 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-tight text-[var(--color-ink)] sm:text-5xl">
                Designing AI agent systems, and the clarity behind them.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-body)] sm:text-lg">
                I build autonomous multi-agent tools every day and write about the thinking loops
                that keep smart engineers stuck. Book a focused 1:1 on agent architecture, senior
                interviews, or an unhurried talk at a crossroads.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#sessions-grid"
                  className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-on-accent)]"
                >
                  Book a 1:1 Session
                </a>
                <a
                  href="#systems-workbench"
                  className="s-card inline-flex min-h-[44px] items-center px-5 py-2.5 text-sm font-medium text-[var(--color-ink)]"
                >
                  Inspect My Systems
                </a>
              </div>

              <dl className="mt-8 grid max-w-xl grid-cols-1 gap-4 border-t border-[var(--color-border)] pt-5 sm:grid-cols-3">
                {[
                  ["Rating", "5.0 / 5 (2 reviews)", ""],
                  ["Schedule", "Mon to Sat, Google Calendar", ""],
                  ["Direct Storefront", "topmate.io/akshayborse", TOPMATE],
                ].map(([k, v, url]) => (
                  <div key={k}>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-muted)]">
                      {k}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                      {url ? (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--color-accent)] underline underline-offset-4"
                        >
                          {v}
                        </a>
                      ) : (
                        v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="s-card overflow-hidden bg-[#0E1115] shadow-lg">
              <img
                src="/sessions-assets/hero-prism.jpg"
                alt="Obsidian optical prism refracting a warm brass beam"
                width={1344}
                height={756}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section id="systems-workbench" className="s-sec">
          <div className="s-wrap">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="s-eyebrow">Live Workbench</p>
                <h2 className="mt-2 font-display text-3xl font-normal text-[var(--color-ink)]">
                  Agent systems I run daily
                </h2>
              </div>
              <p className="max-w-md text-sm text-[var(--color-ink-muted)]">
                Real architectures behind my workflow, not slide decks. Pick a system to inspect its
                pipeline.
              </p>
            </div>

            <div className="s-card mt-8 grid overflow-hidden lg:grid-cols-[260px_1fr]">
              <div
                className="flex gap-2 overflow-x-auto border-b border-[var(--color-border)] p-3 lg:flex-col lg:border-b-0 lg:border-r"
                role="tablist"
                aria-label="AI Systems"
              >
                {SYSTEM_ORDER.map((key) => {
                  const item = SYSTEMS[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={activeSystem === key}
                      onClick={() => setActiveSystem(key)}
                      className={`shrink-0 rounded-xl border px-3.5 py-2.5 text-left ${
                        activeSystem === key
                          ? "border-[var(--color-accent)] bg-[var(--color-surface-mid)]"
                          : "border-transparent"
                      }`}
                    >
                      <span className="block text-sm font-semibold text-[var(--color-ink)]">
                        {item.name}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] text-[var(--color-ink-muted)]">
                        {item.role}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 sm:p-7" aria-live="polite">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-normal text-[var(--color-ink)]">
                    {sys.name}
                  </h3>
                  <span className="font-mono text-xs text-[var(--color-accent)]">{sys.status}</span>
                </div>
                <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
                  <PipelineDiagram nodes={sys.nodes} />
                </div>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--color-body)] sm:text-base">
                  {sys.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {sys.stack.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-ink-muted)]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sessions-grid" className="s-sec">
          <div className="s-wrap">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="s-eyebrow">1:1 Bookings via Topmate</p>
                <h2 className="mt-2 font-display text-3xl font-normal text-[var(--color-ink)]">
                  Choose a session
                </h2>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter sessions">
                {(
                  [
                    ["all", "All (8)"],
                    ["ai", "AI & Engineering"],
                    ["clarity", "Clarity & Life"],
                    ["quick", "Quick Start"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFilter(id)}
                    className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                      filter === id
                        ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-bg)]"
                        : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-body)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {featured.length > 0 && (
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {featured.map((s) => (
                  <SessionCard key={s.id} item={s} hero />
                ))}
              </div>
            )}

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {compact.map((s) => (
                <SessionCard key={s.id} item={s} />
              ))}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[var(--color-ink-muted)]">
              All sessions are free for now. If a conversation helps you, please leave an honest
              review on Topmate afterward. Availability syncs live with Google Calendar (Mon to Sat,
              Pacific Time, 24-hour notice).
            </p>
          </div>
        </section>

        <section className="s-sec">
          <div className="s-wrap grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <blockquote className="s-card flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="font-serif text-3xl leading-none text-[var(--color-accent)]">
                  &ldquo;
                </p>
                <p className="mt-3 font-display text-xl leading-relaxed text-[var(--color-ink)] sm:text-2xl">
                  I went in thinking I needed a plan. I left realizing I needed to see the problem
                  differently. Akshay didn&rsquo;t give me a checklist or a script, he asked the
                  kind of questions that made me sit with things I&rsquo;d been avoiding. One
                  conversation, and I stopped spinning.
                </p>
              </div>
              <footer className="mt-6 border-t border-[var(--color-border)] pt-4">
                <strong className="block text-sm font-semibold text-[var(--color-ink)]">
                  Bhagyashree Vaidya
                </strong>
                <span className="text-xs text-[var(--color-ink-muted)]">
                  5 / 5 verified Topmate review &middot; April 2026
                </span>
              </footer>
            </blockquote>

            <aside className="s-card flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="s-eyebrow">About &amp; Writing</p>
                <h3 className="mt-2 font-display text-2xl font-normal text-[var(--color-ink)]">
                  Invisible Thinking Loops
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-body)]">
                  I spent 6 years at Amazon and now work as a Senior Software Engineer at Microsoft
                  US. Most problems in engineering and life come down to architecture: either the
                  systems you build, or the loops running quietly in your head.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--color-border)] pt-4 text-sm font-medium">
                {[
                  ["Read essays on Medium", "https://medium.com/@amsborse"],
                  ["LinkedIn (2,000+ followers)", "https://www.linkedin.com/in/amsborse/"],
                  ["Direct Topmate storefront", TOPMATE],
                ].map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                  >
                    <span>{label}</span>
                    <span>&rarr;</span>
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="pt-14">
          <div className="s-wrap max-w-4xl">
            <p className="s-eyebrow">Before Booking</p>
            <h2 className="mt-2 font-display text-3xl font-normal text-[var(--color-ink)]">
              Common questions
            </h2>

            <div className="s-card mt-6 divide-y divide-[var(--color-border)]">
              {FAQS.map(([q, a], idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={q} className="px-5 py-4 sm:px-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[var(--color-ink)] sm:text-base"
                    >
                      <span>{q}</span>
                      <span className="font-mono text-lg text-[var(--color-ink-muted)]">
                        {isOpen ? "-" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm leading-relaxed text-[var(--color-body)]">{a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
