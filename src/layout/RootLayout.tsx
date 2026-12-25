import { DesignEffects } from "@/components/DesignEffects";
import { lazy, Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { SkyField } from "@/components/sky/SkyField";
import { isImmersiveSandbox, shouldDisableGlobalEffects } from "@/layout/immersiveRoutes";

const LazyInteractiveParticles = lazy(() =>
  import("@/components/InteractiveParticles").then((mod) => ({
    default: mod.InteractiveParticles,
  }))
);

function PageSkeleton() {
  return (
    // A full screen tall, so the footer starts below the fold and does not jump when the page arrives.
    <div className="flex min-h-[100svh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--color-accent)] border-t-transparent motion-reduce:animate-none" />
        <span className="font-mono text-sm tracking-wider text-[var(--color-ink-muted)]">
          Loading…
        </span>
      </div>
    </div>
  );
}

export function RootLayout() {
  const location = useLocation();

  const isHome = location.pathname === "/";
  const isImmersive = isImmersiveSandbox(location.pathname);
  const disableGlobalEffects = shouldDisableGlobalEffects(location.pathname);
  // The earlier particle network stays available: open any page with `?ambient=particles`.
  const wantsParticles = new URLSearchParams(location.search).get("ambient") === "particles";

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  return (
    <div
      className={`relative flex flex-col ${isImmersive ? "h-dvh overflow-hidden" : "min-h-screen overflow-hidden"}`}
      style={{ background: "transparent" }}
    >
      {!disableGlobalEffects && !isHome ? <SkyField /> : null}
      {!disableGlobalEffects && wantsParticles ? (
        <Suspense fallback={null}>
          <LazyInteractiveParticles intensity="intense" />
        </Suspense>
      ) : null}
      {isHome ? (
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[var(--color-bg)]" aria-hidden />
      ) : null}
      <a
        href="#main"
        className="absolute left-[-9999px] top-4 z-[100] rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm text-[var(--color-ink)] shadow-sm focus:left-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30"
      >
        Skip to content
      </a>
      <Navbar />
      <DesignEffects />
      <main
        id="main"
        className={`relative z-10 ${isImmersive ? "min-h-0 flex-1 overflow-hidden" : "flex-1"}`}
        tabIndex={-1}
      >
        <div
          key={location.pathname}
          className={isImmersive ? "flex h-full min-h-0 flex-col" : undefined}
        >
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
      {!isImmersive && <Footer />}
    </div>
  );
}
