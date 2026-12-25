import { useEffect, useRef } from "react";
import { Seo } from "@/components/Seo";
import { useTheme } from "@/theme/ThemeProvider";

/**
 * Hosts the interactive Life Timeline inside the portfolio's exact header shell.
 * Keeps theme synchronized live via `postMessage` and hides duplicate inner chrome
 * through `?shell=portfolio`.
 */
export default function TimelinePage() {
  const { theme } = useTheme();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const initialThemeRef = useRef(theme);
  const src = `/timeline/site/index.html?shell=portfolio&theme=${initialThemeRef.current}`;

  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage({ type: "portfolio-theme", theme }, window.location.origin);
  }, [theme]);

  const handleLoad = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage({ type: "portfolio-theme", theme }, window.location.origin);
  };

  return (
    <>
      <Seo
        title="Timeline — Akshay Borse"
        description="Interactive map and life timeline charting cities, education, engineering roles, and milestones."
        path="/timeline"
      />
      <div className="relative h-full w-full pt-[4.75rem] bg-[var(--color-bg)]">
        <iframe
          ref={iframeRef}
          src={src}
          title="Life Timeline"
          onLoad={handleLoad}
          className="block h-full w-full border-0 bg-[var(--color-bg)]"
        />
      </div>
    </>
  );
}
