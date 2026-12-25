/**
 * The hero's live layers on top of the art plate: lake ripples, waterfall flow, ring light,
 * orbiting ring lights, core sparkle, beam pulse, module glow, failure and recovery, and the
 * request packet. The shader and renderer come from the arsenal-scene package (one draw call
 * per frame, WebGL 1); this file fixes the hero's preset and module count.
 */
import {
  buildFragment,
  createSceneRenderer,
  HERO_PLATE,
  type SceneRenderer,
} from "@amsborse/arsenal-scene";

export const MODULE_COUNT = 7;

export interface PlateFrame {
  time: number;
  light: boolean;
  /** 0..1 how much of the scene is dimmed by an outage. */
  outage: number;
  /** Per module: x, y (plate px), amber highlight 0..1, failure 0..1. */
  modules: Float32Array;
  /** Per module: recovery glow 0..1. */
  recovery: Float32Array;
  /** Packet x, y (plate px), visibility 0..1, blocked 0/1. */
  packet: Float32Array;
}

export interface PlateRenderer extends SceneRenderer {
  render(frame: PlateFrame): void;
}

/**
 * Tightened waterfall/mist bounds derived from the painted water curtains so shader flow
 * never spills onto surrounding rock ledges. All other geometry stays identical to HERO_PLATE.
 */
const HERO_PLATE_TIGHT = {
  ...HERO_PLATE,
  falls: [
    { x0: 906, y0: 604, x1: 998, y1: 722 },
    { x0: 1044, y0: 650, x1: 1134, y1: 734 },
  ],
  mist: { x0: 902, y0: 710, x1: 1138, y1: 754 },
};

/** The hero's full fragment shader source, for tests and the package's parity fixture. */
export const FRAGMENT = buildFragment(HERO_PLATE_TIGHT, { modules: MODULE_COUNT });

/** Throws when WebGL is unavailable or the shader fails, so the caller can fall back loudly. */
export function createPlateRenderer(canvas: HTMLCanvasElement): PlateRenderer {
  return createSceneRenderer(canvas, HERO_PLATE_TIGHT, { modules: MODULE_COUNT });
}
