import { useState } from "react";
import { Icon } from "./Icons.tsx";

const MODULES = [
  {
    id: "manthan",
    name: "Manthan",
    script: "मन्थन",
    verb: "Discovers",
    icon: "discover",
    example:
      "A new tool surfaces. Manthan checks the evidence and explains why it could matter to you.",
    y: 16,
  },
  {
    id: "smriti",
    name: "Smriti",
    script: "स्मृति",
    verb: "Remembers",
    icon: "memory",
    example: "An idea worth keeping becomes a question you revisit, just before you forget.",
    y: 50,
  },
  {
    id: "kriya",
    name: "Kriya",
    script: "क्रिया",
    verb: "Acts",
    icon: "act",
    example: "A plan becomes a concrete next step, reviewed by you before anything is carried out.",
    y: 84,
  },
] as const;
type ModuleKey = (typeof MODULES)[number]["id"];
export type ModuleState = { active: boolean; status: string; href?: string; onOpen?: () => void };

// Where the ring sits in the map, as fractions of its box.
const RING_X = 0.34;
const RING_R = 0.29;
/** The map's height for a width of 640, as in its CSS aspect ratio. */
const HEIGHT = 290;

/**
 * The SUTRA hero map rendered with pure SVG + CSS compositor animations (zero WebGPU overhead).
 */
export function HomeOrbit({ activity }: { activity?: Partial<Record<ModuleKey, ModuleState>> }) {
  const [selected, setSelected] = useState<ModuleKey>("manthan");
  const [hovered, setHovered] = useState<ModuleKey | null>(null);
  const publicView = activity === undefined;

  const levels = MODULES.map((module): [number, number] => {
    const lit = publicView ? selected === module.id : (activity[module.id]?.active ?? false);
    const focus = hovered === module.id ? 0.7 : 0;
    return lit ? [1, 1] : [Math.max(0.3, focus), 0];
  });

  const example = MODULES.find((module) => module.id === selected)!;
  return (
    <figure
      className={`hero-intelligence ${publicView ? "journey-public" : "journey-private"}`}
      aria-label="SUTRA intelligence map"
      data-renderer="static"
    >
      <div
        className="thread-art"
        data-running="false"
        data-selected={publicView ? selected : undefined}
      >
        <div className="map-canvas">
          <StaticMap levels={levels} />
          <ul className="journey-modules">
            {MODULES.map((module) => {
              const state = activity?.[module.id];
              const lit = publicView ? selected === module.id : (state?.active ?? false);
              const body = (
                <>
                  <span className="module-symbol">
                    <Icon name={module.icon} />
                  </span>
                  <span className="module-name">
                    <strong>{module.name}</strong>
                    <span lang="sa">{module.script}</span>
                  </span>
                  <small>{publicView ? module.verb : (state?.status ?? "Not available yet")}</small>
                </>
              );
              return (
                <li
                  key={module.id}
                  className={`map-${module.id}`}
                  data-active={lit}
                  style={{ top: `${module.y}%` }}
                  onPointerEnter={() => setHovered(module.id)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(module.id)}
                  onBlur={() => setHovered(null)}
                >
                  {publicView ? (
                    <button type="button" aria-pressed={lit} onClick={() => setSelected(module.id)}>
                      {body}
                    </button>
                  ) : state?.active && state.href ? (
                    <a href={state.href} target="_blank" rel="noreferrer noopener">
                      {body}
                    </a>
                  ) : state?.onOpen ? (
                    <button type="button" onClick={state.onOpen}>
                      {body}
                    </button>
                  ) : (
                    <div className="module-quiet">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {publicView ? (
        <figcaption className="journey-example" aria-live="polite">
          <span>{example.name} · Illustrative example</span>
          <p>{example.example}</p>
        </figcaption>
      ) : (
        <figcaption>Light marks something ready for your attention.</figcaption>
      )}
    </figure>
  );
}

/** Static SVG composition with lightweight CSS-only ring breathing and active thread glow. */
function StaticMap({ levels }: { levels: [number, number][] }) {
  const cx = RING_X * 640;
  const cy = HEIGHT / 2;
  const r = RING_R * HEIGHT;
  const colors = ["#f3c77c", "#79e0cd", "#d8ccb0"];
  return (
    <svg
      className="map-static"
      viewBox={`0 0 640 ${HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="sutra-ring-glow">
          <stop offset="0.55" style={{ stopColor: "var(--ring-glow, #f4c47a)" }} stopOpacity="0" />
          <stop
            offset="0.8"
            style={{ stopColor: "var(--ring-glow, #f4c47a)" }}
            stopOpacity="0.22"
          />
          <stop offset="1" style={{ stopColor: "var(--ring-glow, #f4c47a)" }} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" style={{ stroke: "var(--ring-floor, #e2bd7f)" }}>
        {[1.5, 2.15, 2.95].map((k, i) => (
          <ellipse
            key={k}
            className="map-static__ripple"
            style={{ animationDelay: `${i * 1.4}s` }}
            cx={cx + 10}
            cy={cy + r * 1.5}
            rx={r * k}
            ry={r * k * 0.24}
            opacity={0.2 - i * 0.06}
          />
        ))}
      </g>
      {MODULES.map((module, i) => {
        const [level, flow] = levels[i]!;
        const y = (module.y / 100) * HEIGHT;
        const sx = cx + r * 0.52;
        const sy = cy - (1 - i) * r * 0.55;
        return (
          <path
            key={module.id}
            className={`module-thread${level > 0.9 ? " map-static__thread--active" : ""}`}
            d={`M${sx} ${sy} C${sx + 90} ${sy}, ${452 - 110} ${y}, 452 ${y}`}
            fill="none"
            style={{ stroke: `var(--thread-${i}, ${colors[i]})` }}
            strokeWidth={level > 0.9 ? 1.8 : 1.1}
            strokeDasharray={flow < 0 ? "2 6" : undefined}
            opacity={Math.max(0.18, level)}
          />
        );
      })}
      <g transform={`rotate(-6 ${cx} ${cy})`} fill="none">
        <ellipse
          className="map-static__ring-glow"
          cx={cx}
          cy={cy}
          rx={r * 0.62}
          ry={r * 1.12}
          stroke="url(#sutra-ring-glow)"
          strokeWidth="30"
        />
        <ellipse
          cx={cx - 12}
          cy={cy}
          rx={r * 0.58}
          ry={r * 1.08}
          style={{ stroke: "var(--ring-back, #caa062)" }}
          strokeWidth="1.4"
          opacity="0.7"
        />
        <ellipse
          cx={cx + 12}
          cy={cy}
          rx={r * 0.58}
          ry={r * 1.08}
          style={{ stroke: "var(--ring-front, #e2b877)" }}
          strokeWidth="1.4"
          opacity="0.85"
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx={r * 0.5}
          ry={r * 0.96}
          style={{ stroke: "var(--ring-core, #fff0d2)" }}
          strokeWidth="2.4"
        />
      </g>
    </svg>
  );
}
