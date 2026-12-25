import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChapterHeading } from "./ChapterHeading";

type Study = { title: string; body: string; to: string; sketch: ReactNode };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
  strokeLinecap: "round" as const,
};

/** Each sketch distills one pillar of the GitHub workshop in a few hairlines. */
const studies: readonly Study[] = [
  {
    title: "AI Agent Federation",
    body: "Vishwakarma, Kriya, Viveka, Smriti, Sabha, and AgentSkills — durable multi-agent orchestration, routing, institutional memory, and shared CLI skills.",
    to: "/connect#systems-workbench",
    sketch: (
      <>
        <circle {...stroke} className="sketch-accent" cx="14" cy="30" r="4" />
        <path {...stroke} d="M18 30h14M32 30l14-14M32 30l14 14M32 30h14" />
        <circle {...stroke} cx="52" cy="14" r="4" />
        <circle {...stroke} cx="52" cy="30" r="4" />
        <circle {...stroke} cx="52" cy="46" r="4" />
      </>
    ),
  },
  {
    title: "Research & Media Engines",
    body: "Manthan, Katha, and Naad — citation-checked daily chronicles, storytelling and documentary pipelines, and DSP-backed audio intelligence.",
    to: "/arsenal/writing",
    sketch: (
      <>
        <path {...stroke} d="M14 14h40M14 26h28M14 38h36M14 48h22" />
        <rect {...stroke} className="sketch-accent" x="46" y="22" width="10" height="10" rx="2" />
      </>
    ),
  },
  {
    title: "Products & Systems",
    body: "Domus, FinanceOS, CareerOS, LeetDesign, and Ad-infinitum — family hubs, explainable finance, simulations, and Linux F2FS kernel research.",
    to: "/projects",
    sketch: (
      <>
        <path {...stroke} d="M10 46V30M22 46V18M34 46V36M46 46V10M58 46V24" />
        <path {...stroke} className="sketch-accent" d="M6 50h56" />
      </>
    ),
  },
  {
    title: "Interactive Visual Labs",
    body: "Yantra, Cosmic UI, and Arsenal — real-time WebGL shaders, particle cores, gravity wells, and restrained motion primitives.",
    to: "/projects#arsenal",
    sketch: (
      <>
        <ellipse {...stroke} cx="34" cy="30" rx="26" ry="10" />
        <ellipse {...stroke} cx="34" cy="30" rx="14" ry="22" />
        <circle className="sketch-accent sketch-accent--fill" cx="34" cy="30" r="3" />
      </>
    ),
  },
];

/** Across the workshop: the four pillars spanning the full GitHub portfolio. */
export function DepthChapter() {
  const reduce = useReducedMotion();
  return (
    <section id="workshop" aria-labelledby="workshop-title" className="chapter article-shell">
      <ChapterHeading
        id="workshop-title"
        eyebrow="Across the workshop"
        title="One ecosystem, many instruments."
      >
        From multi-agent infrastructure and research engines to open-source products and visual labs
        — every repo feeds into the same craft.
      </ChapterHeading>

      <ul className="studies">
        {studies.map((study, index) => (
          <motion.li
            key={study.to}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to={study.to} className="study editorial-card">
              <svg className="study__sketch" viewBox="0 0 68 60" aria-hidden="true">
                {study.sketch}
              </svg>
              <span className="study__text">
                <span className="study__title">
                  {study.title}
                  <span className="study__arrow" aria-hidden="true">
                    →
                  </span>
                </span>
                <span className="study__body">{study.body}</span>
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
