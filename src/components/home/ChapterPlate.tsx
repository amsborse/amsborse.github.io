import { useRef } from "react";
import { useDocumentTheme, usePrefersReducedMotion } from "@/components/stage/PageStage";
import { PlateAmbientLayer } from "@/components/stage/PlateAmbientLayer";
import { useLiveVisibility } from "@/components/stage/useLiveVisibility";
import { LazyDesignPlate } from "@/designs/LazyDesignPlate";
import { useDocumentDesign } from "@/theme/useDocumentDesign";
import { designById } from "@/designs/registry";

type PlateName = "horizon" | "contact";

/** A generated art plate behind a chapter: theme-aware, lazy, with CSS-only ambient motion. */
export function ChapterPlate({ name, className }: { name: PlateName; className: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const theme = useDocumentTheme();
  const still = usePrefersReducedMotion();
  useLiveVisibility(hostRef, still);
  const treatment = designById(useDocumentDesign()).plate;
  const base = `${import.meta.env.BASE_URL}assets/cinematic/${name}/${name}-${theme}`;
  if (treatment) {
    return (
      <div className={className} aria-hidden="true">
        <LazyDesignPlate chapter={name} treatment={treatment} theme={theme} />
      </div>
    );
  }
  return (
    <div ref={hostRef} className={`chapter-plate ${className}`} aria-hidden="true">
      <div className="chapter-plate__frame">
        <picture key={theme}>
          <source media="(max-width: 720px)" srcSet={`${base}-960.webp`} />
          <img
            src={`${base}.webp`}
            alt=""
            width={1672}
            height={941}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <PlateAmbientLayer motif={name} theme={theme} />
      </div>
    </div>
  );
}
