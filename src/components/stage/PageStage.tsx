import { lazy, Suspense, useRef, useSyncExternalStore, type ReactNode } from "react";
import { LazyDesignPlate } from "@/designs/LazyDesignPlate";
import { designById } from "@/designs/registry";
import { useDocumentDesign } from "@/theme/useDocumentDesign";
import { PlateAmbientLayer } from "./PlateAmbientLayer";
import { useLiveVisibility } from "./useLiveVisibility";
import "./page-stage.css";

/** Motifs the earlier line-art stage knows how to draw. */
export type PageMotif = "about" | "experience" | "writing" | "learning" | "contact";
/** Every chapter that opens with a plate from the island world. */
export type StageMotif = PageMotif | "projects";

const ClassicPageStage = lazy(() =>
  import("./ClassicPageStage").then((module) => ({ default: module.ClassicPageStage }))
);

/** Generated art plates, one scene per chapter, each lit separately for night and dawn. */
const plates: Record<StageMotif, string> = {
  about: "about",
  experience: "experience",
  projects: "projects",
  writing: "writing",
  learning: "learning",
  contact: "contact",
};

type Theme = "dark" | "light";

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const readTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

/** The site theme, read from the document so the stage also works outside the theme provider. */
export function useDocumentTheme(): Theme {
  return useSyncExternalStore(subscribeToTheme, readTheme, () => "dark");
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
/** The reader's reduced-motion setting, kept current while the page is open. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false
  );
}

const wantsClassicStage = () =>
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("stage") === "classic";

type StageProps = {
  motif: StageMotif;
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
  count?: number;
};

export function PageStage(props: StageProps) {
  if (wantsClassicStage()) {
    const motif: PageMotif = props.motif === "projects" ? "learning" : props.motif;
    return (
      <Suspense fallback={<PlateStage {...props} />}>
        <ClassicPageStage {...props} motif={motif} />
      </Suspense>
    );
  }
  return <PlateStage {...props} />;
}

function PlateStage({ motif, eyebrow, title, lede, children, count = 0 }: StageProps) {
  const stage = useRef<HTMLElement>(null);
  const theme = useDocumentTheme();
  const treatment = designById(useDocumentDesign()).plate;
  // Follows the system setting live, so turning reduced motion on mid-visit stills the stage.
  const still = usePrefersReducedMotion();
  useLiveVisibility(stage, still);
  const base = `${import.meta.env.BASE_URL}assets/cinematic/${plates[motif]}/${plates[motif]}-${theme}`;
  return (
    <section
      ref={stage}
      className={`page-stage page-stage--${motif}`}
      data-renderer="static"
      data-gate-count={motif === "experience" ? count : undefined}
    >
      <div className="page-stage__static" aria-hidden="true">
        <div className="page-stage__plate">
          {!treatment ? (
            <>
              <picture key={theme}>
                <source media="(max-width: 720px)" srcSet={`${base}-960.webp`} />
                <img
                  className="page-stage__art"
                  src={`${base}.webp`}
                  alt=""
                  width={1672}
                  height={941}
                  decoding="async"
                  fetchPriority="high"
                />
              </picture>
              <PlateAmbientLayer motif={motif} theme={theme} />
            </>
          ) : (
            <LazyDesignPlate chapter={motif} treatment={treatment} theme={theme} />
          )}
          <span className="page-stage__glow" />
        </div>
        <span className="page-stage__mist" />
      </div>
      <div className="page-stage__copy">
        <p className="page-stage__eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {lede ? <div className="page-stage__lede">{lede}</div> : null}
        {children ? <div className="page-stage__links">{children}</div> : null}
      </div>
    </section>
  );
}
