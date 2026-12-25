import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PLATE_MOTION, type CinematicPlateId } from "@/components/stage/plateMotion";
import { PlateAmbientLayer } from "@/components/stage/PlateAmbientLayer";

const ALL_PLATES: readonly CinematicPlateId[] = [
  "about",
  "experience",
  "projects",
  "writing",
  "learning",
  "contact",
  "horizon",
];

describe("cinematic plate motion config", () => {
  it("defines bounded coordinates and positive durations for all 7 plates", () => {
    for (const id of ALL_PLATES) {
      const spec = PLATE_MOTION[id];
      const total = spec.lamps.length + spec.falls.length + spec.ripples.length;
      expect(total, id).toBeGreaterThan(0);

      for (const lamp of spec.lamps) {
        expect(lamp.x, `${id}.${lamp.id}.x`).toBeGreaterThanOrEqual(0);
        expect(lamp.x, `${id}.${lamp.id}.x`).toBeLessThanOrEqual(100);
        expect(lamp.y, `${id}.${lamp.id}.y`).toBeGreaterThanOrEqual(0);
        expect(lamp.y, `${id}.${lamp.id}.y`).toBeLessThanOrEqual(100);
        expect(lamp.size, `${id}.${lamp.id}.size`).toBeGreaterThan(0);
        expect(lamp.duration, `${id}.${lamp.id}.duration`).toBeGreaterThan(0);
        if (lamp.reflection) {
          expect(lamp.reflection.y).toBeGreaterThanOrEqual(0);
          expect(lamp.reflection.y).toBeLessThanOrEqual(100);
          expect(lamp.reflection.width).toBeGreaterThan(0);
          expect(lamp.reflection.height).toBeGreaterThan(0);
        }
      }

      for (const fall of spec.falls) {
        expect(fall.left, `${id}.${fall.id}.left`).toBeGreaterThanOrEqual(0);
        expect(fall.left + fall.width, `${id}.${fall.id}.right`).toBeLessThanOrEqual(100);
        expect(fall.top, `${id}.${fall.id}.top`).toBeGreaterThanOrEqual(0);
        expect(fall.top + fall.height, `${id}.${fall.id}.bottom`).toBeLessThanOrEqual(100);
        expect(fall.duration, `${id}.${fall.id}.duration`).toBeGreaterThan(0);
      }

      for (const ripple of spec.ripples) {
        expect(ripple.x, `${id}.${ripple.id}.x`).toBeGreaterThanOrEqual(0);
        expect(ripple.x, `${id}.${ripple.id}.x`).toBeLessThanOrEqual(100);
        expect(ripple.y, `${id}.${ripple.id}.y`).toBeGreaterThanOrEqual(0);
        expect(ripple.y, `${id}.${ripple.id}.y`).toBeLessThanOrEqual(100);
        expect(ripple.duration, `${id}.${ripple.id}.duration`).toBeGreaterThan(0);
      }
    }
  });

  it("renders accessible decorative overlays in both dark and light themes", () => {
    for (const id of ALL_PLATES) {
      for (const theme of ["dark", "light"] as const) {
        const html = renderToStaticMarkup(createElement(PlateAmbientLayer, { motif: id, theme }));
        expect(html).toContain('aria-hidden="true"');
        expect(html).toContain(`plate-ambient--${theme}`);
        expect(html).toContain("plate-lamp");
      }
    }
  });
});
