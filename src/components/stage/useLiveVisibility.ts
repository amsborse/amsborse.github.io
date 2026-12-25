import { useEffect, type RefObject } from "react";

/**
 * Sets `data-live="true"` on a stage element only while it intersects the viewport,
 * the tab is visible, and reduced motion is off. Zero rAF, zero pointer listeners.
 */
export function useLiveVisibility(target: RefObject<HTMLElement | null>, still: boolean) {
  useEffect(() => {
    const element = target.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (still) {
      delete element.dataset.live;
      return;
    }

    let onScreen = false;
    const sync = () => {
      if (onScreen && !document.hidden) element.dataset.live = "true";
      else delete element.dataset.live;
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting);
      sync();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      delete element.dataset.live;
    };
  }, [target, still]);
}
