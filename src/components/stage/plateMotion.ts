/**
 * Scene-accurate coordinates (percentages of each 1672x941 plate) for lightweight CSS-only
 * ambient motion: lanterns that gently cycle on/off or breathe, flowing waterfall streaks,
 * and calm water ripples. Zero WebGL, zero rAF, compositor-only (`transform` + `opacity`).
 */
export type CinematicPlateId =
  "about" | "experience" | "projects" | "writing" | "learning" | "contact" | "horizon";

export interface LampSpec {
  id: string;
  /** Center X, percentage of plate width (0..100). */
  x: number;
  /** Center Y, percentage of plate height (0..100). */
  y: number;
  /** Glow width, percentage of plate width. */
  size: number;
  /** Optional glow height (% of plate height) for tall standing lanterns. */
  height?: number;
  /** Cycle length in seconds (unhurried, calm pacing). */
  duration: number;
  /** Phase offset in seconds so neighboring lamps never blink in lockstep. */
  delay: number;
  /** `cycle` gently turns a lamp down low and back on; `breathe` stays softly lit. */
  mode: "cycle" | "breathe";
  /** Optional shimmering reflection column cast onto the water beneath the lamp. */
  reflection?: {
    y: number;
    width: number;
    height: number;
  };
}

export interface WaterfallSpec {
  id: string;
  left: number;
  top: number;
  width: number;
  height: number;
  /** Streak scroll duration in seconds (lower = faster water). */
  duration: number;
  delay?: number;
  /** Render a tiny soft mist puff at the base of the fall. */
  mist?: boolean;
}

export interface RippleSpec {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  duration: number;
  delay: number;
}

export interface PlateMotionSpec {
  lamps: readonly LampSpec[];
  falls: readonly WaterfallSpec[];
  ripples: readonly RippleSpec[];
}

export const PLATE_MOTION: Readonly<Record<CinematicPlateId, PlateMotionSpec>> = {
  about: {
    lamps: [
      {
        id: "stone-lantern",
        x: 81.3,
        y: 53.5,
        size: 11,
        duration: 9.5,
        delay: 0,
        mode: "cycle",
        reflection: { y: 84, width: 7, height: 18 },
      },
      {
        id: "arch-shimmer",
        x: 56.2,
        y: 45.5,
        size: 14,
        duration: 8,
        delay: 2.2,
        mode: "breathe",
      },
    ],
    falls: [
      {
        id: "main-fall",
        left: 85.8,
        top: 63.4,
        width: 3.6,
        height: 10.2,
        duration: 1.9,
        mist: true,
      },
      {
        id: "left-fall",
        left: 52.3,
        top: 68.8,
        width: 2.8,
        height: 6.0,
        duration: 1.6,
        delay: 0.5,
        mist: true,
      },
    ],
    ripples: [{ id: "lake-ring", x: 44, y: 72.5, width: 18, height: 6, duration: 6.5, delay: 0 }],
  },
  experience: {
    lamps: [
      {
        id: "tier-top",
        x: 84.8,
        y: 27.5,
        size: 13,
        duration: 10,
        delay: 0,
        mode: "cycle",
      },
      {
        id: "tier-upper",
        x: 71.2,
        y: 43.5,
        size: 9.5,
        duration: 9,
        delay: 2.3,
        mode: "cycle",
      },
      {
        id: "tier-lower",
        x: 60.0,
        y: 59.5,
        size: 9.5,
        duration: 11,
        delay: 4.7,
        mode: "cycle",
        reflection: { y: 89, width: 6, height: 16 },
      },
      {
        id: "tier-base",
        x: 49.0,
        y: 74.0,
        size: 8.5,
        duration: 8.5,
        delay: 1.4,
        mode: "cycle",
        reflection: { y: 90, width: 6, height: 15 },
      },
    ],
    falls: [
      { id: "upper-fall", left: 76.1, top: 35.0, width: 1.4, height: 11.5, duration: 1.6 },
      {
        id: "mid-fall",
        left: 65.2,
        top: 49.5,
        width: 1.5,
        height: 13.0,
        duration: 1.75,
        delay: 0.4,
      },
      {
        id: "lower-fall",
        left: 55.1,
        top: 63.8,
        width: 1.7,
        height: 20.5,
        duration: 1.95,
        delay: 0.8,
        mist: true,
      },
    ],
    ripples: [{ id: "fall-pool", x: 55.5, y: 84.5, width: 16, height: 5, duration: 5.5, delay: 0 }],
  },
  projects: {
    lamps: [
      {
        id: "front-lantern",
        x: 79.8,
        y: 71.0,
        size: 13,
        duration: 9.5,
        delay: 0.4,
        mode: "cycle",
        reflection: { y: 92, width: 8, height: 14 },
      },
      {
        id: "pavilion-lantern",
        x: 66.8,
        y: 22.0,
        size: 8,
        duration: 11.5,
        delay: 3.6,
        mode: "cycle",
        reflection: { y: 31, width: 4, height: 9 },
      },
      {
        id: "orb-glow",
        x: 78.2,
        y: 26.5,
        size: 8,
        duration: 7,
        delay: 1.8,
        mode: "breathe",
      },
    ],
    falls: [
      {
        id: "island-fall",
        left: 54.4,
        top: 34.4,
        width: 3.1,
        height: 8.2,
        duration: 1.7,
        mist: true,
      },
    ],
    ripples: [
      { id: "bonsai-ring", x: 41, y: 66.5, width: 18, height: 5.5, duration: 7, delay: 0 },
      { id: "front-ring", x: 68, y: 83, width: 20, height: 6, duration: 8, delay: 3 },
    ],
  },
  writing: {
    lamps: [
      {
        id: "paper-lantern",
        x: 89.0,
        y: 41.5,
        size: 14,
        height: 28,
        duration: 10.5,
        delay: 0,
        mode: "cycle",
        reflection: { y: 84, width: 11, height: 22 },
      },
    ],
    falls: [],
    ripples: [{ id: "calm-lake", x: 86, y: 81, width: 22, height: 6, duration: 7.5, delay: 0.6 }],
  },
  learning: {
    lamps: [
      {
        id: "pavilion-lantern",
        x: 62.2,
        y: 57.5,
        size: 9.5,
        duration: 9,
        delay: 1.1,
        mode: "cycle",
        reflection: { y: 84, width: 5.5, height: 15 },
      },
      {
        id: "core-orb",
        x: 73.0,
        y: 41.0,
        size: 12,
        duration: 6.5,
        delay: 0,
        mode: "breathe",
        reflection: { y: 91, width: 7, height: 14 },
      },
    ],
    falls: [
      {
        id: "island-cascade",
        left: 77.6,
        top: 62.5,
        width: 5.5,
        height: 16.5,
        duration: 1.75,
        mist: true,
      },
    ],
    ripples: [{ id: "orbit-lake", x: 72, y: 74, width: 34, height: 8, duration: 6.5, delay: 0.3 }],
  },
  contact: {
    lamps: [
      {
        id: "dock-lantern",
        x: 71.0,
        y: 47.0,
        size: 12,
        duration: 9.5,
        delay: 0.5,
        mode: "cycle",
        reflection: { y: 84, width: 7.5, height: 24 },
      },
    ],
    falls: [],
    ripples: [
      { id: "boat-ripple", x: 52.5, y: 71.5, width: 18, height: 5.5, duration: 7.5, delay: 0 },
    ],
  },
  horizon: {
    lamps: [
      {
        id: "shore-far-left",
        x: 23.4,
        y: 66.2,
        size: 7.5,
        duration: 10.5,
        delay: 0,
        mode: "cycle",
        reflection: { y: 76, width: 4, height: 12 },
      },
      {
        id: "shore-inner-left",
        x: 37.2,
        y: 67.6,
        size: 5.5,
        duration: 8.8,
        delay: 3.1,
        mode: "cycle",
        reflection: { y: 74, width: 3, height: 8 },
      },
      {
        id: "shore-inner-right",
        x: 67.3,
        y: 66.0,
        size: 6.5,
        duration: 11.2,
        delay: 5.4,
        mode: "cycle",
        reflection: { y: 75, width: 3.5, height: 10 },
      },
      {
        id: "shore-far-right",
        x: 79.2,
        y: 67.5,
        size: 7.5,
        duration: 9.4,
        delay: 1.9,
        mode: "cycle",
        reflection: { y: 76, width: 4, height: 12 },
      },
    ],
    falls: [
      { id: "hill-upper", left: 71.9, top: 58.2, width: 0.95, height: 5.2, duration: 2.1 },
      {
        id: "hill-cove",
        left: 73.7,
        top: 64.9,
        width: 1.25,
        height: 4.0,
        duration: 1.85,
        delay: 0.6,
        mist: true,
      },
    ],
    ripples: [{ id: "wide-shimmer", x: 50, y: 78, width: 44, height: 6, duration: 9, delay: 0.5 }],
  },
};
