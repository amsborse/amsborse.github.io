import type { ShowcaseProject } from "./types";

const cinematicPlate = (id: string, alt: string) => ({
  src: `${import.meta.env.BASE_URL}projects/cinematic/${id}-dark.webp`,
  lightSrc: `${import.meta.env.BASE_URL}projects/cinematic/${id}-light.webp`,
  alt,
  width: 1440,
  height: 900,
});

export const showcase: ShowcaseProject[] = [
  {
    id: "sutra",
    title: "Sutra / Vishwakarma",
    summary:
      "A federated multi-agent operating system: Vishwakarma architecture and governance, Manthan living newspaper, Kriya autonomous coding fleet, Yantra UI foundry, Katha storytelling pipeline, Swadhyay personal intelligence, Viveka routing, and Smriti memory.",
    tags: ["TypeScript", "React 19", "Multi-Agent", "Fastify", "PostgreSQL"],
    images: [
      cinematicPlate(
        "sutra",
        "Floating golden astronomical sphere encircled by glass orbital rings above a mossy stone sanctuary island with three warm-lit pavilions."
      ),
    ],
    status: "Private federation · in active development",
    links: [],
  },
  {
    id: "invisible-loops",
    title: "Invisible Loops",
    summary:
      "An editorial reading platform where concept-heavy essays unfold visually, scene by scene.",
    tags: ["React", "Motion", "Editorial design"],
    images: [
      cinematicPlate(
        "invisible-loops",
        "Sculptural translucent glass Möbius archway curving over a calm reflective pool beside mossy stepping stones and a glowing amber lantern."
      ),
    ],
    links: [
      { label: "Live", href: "https://invisible-loops.vercel.app" },
      { label: "Code", href: "https://github.com/amsborse/InvisibleLoops" },
    ],
  },
  {
    id: "thought-loop-explorer",
    title: "Thought Loop Explorer",
    summary:
      "An interactive skill-tree canvas mapping emotions, thought loops and CBT/ACT patterns.",
    tags: ["React Flow", "TypeScript", "Data viz"],
    images: [
      cinematicPlate(
        "thought-loop",
        "Ancient sculpted bonsai tree growing from a mossy stone islet with tiny warm amber lantern sparks mirrored on calm lake water."
      ),
    ],
    links: [{ label: "Code", href: "https://github.com/amsborse/Thought-Loop-Explorer" }],
  },
  {
    id: "ambient-tv-home",
    title: "Ambient TV Home",
    summary:
      "A cinematic smart-TV home screen for LG webOS and Fire TV: moon phase, flip clock, weather, calendar — built for 10-foot viewing.",
    tags: ["Vanilla JS", "CSS", "webOS", "Android TV"],
    images: [
      cinematicPlate(
        "ambient-tv",
        "Minimalist lakeside cedar pavilion framing calm misty mountain ridges and golden light reflecting on mirror-still water."
      ),
    ],
    status: "Personal build",
    links: [],
  },
  {
    id: "karma-simulator",
    title: "Karma Simulator",
    summary:
      "A cognitive-signature visualizer that maps behavioral traits as a living identity graph.",
    tags: ["React", "Canvas", "Simulation"],
    images: [
      cinematicPlate(
        "karma",
        "Suspended brushed-brass and glass astrolabe rings hovering serenely over concentric golden water ripples flanked by mossy islets."
      ),
    ],
    links: [{ label: "Code", href: "https://github.com/amsborse/KarmaSimulator" }],
  },
  {
    id: "careeros",
    title: "CareerOS",
    summary:
      "An AI-powered career operating system: job-application autofill, résumé and cover-letter tooling, and application tracking in one workspace.",
    tags: ["Next.js", "Chrome MV3", "FastAPI", "Python"],
    images: [
      cinematicPlate(
        "careeros",
        "Curved path of mossy stone stepping slabs lined with glowing amber lanterns leading across calm water to a warm-lit lakeside pavilion gate."
      ),
    ],
    links: [{ label: "Code", href: "https://github.com/Oblivion-Labs-Dev/CareerOS" }],
  },
];
