import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import {
  applySiteTheme,
  cardColorScheme,
  resolveInitialTheme,
  type SiteTheme,
  THEME_STORAGE_KEY,
} from "./theme";
import { trackDesignSwitch } from "@/experiments/client";
import { applySiteDesign, resolveInitialDesign, saveSiteDesign, type SiteDesign } from "./design";

type ThemeContextValue = {
  theme: SiteTheme;
  cardScheme: "light" | "dark";
  setTheme: (theme: SiteTheme) => void;
  toggleTheme: (event?: MouseEvent<HTMLButtonElement>) => void;
  design: SiteDesign;
  setDesign: (design: SiteDesign) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function runThemeFadeFallback(apply: () => void) {
  const rootEl = document.documentElement;
  rootEl.classList.add("site-theme-fade");
  apply();
  window.setTimeout(() => {
    rootEl.classList.remove("site-theme-fade");
    delete rootEl.dataset.themeVt;
  }, 600);
}

/**
 * Manthan-style circular View Transition radiating from the toggle button center.
 * Respects `prefers-reduced-motion: reduce` and falls back to a calm cross-fade.
 */
function applyCircularThemeReveal(apply: () => void, event?: MouseEvent<HTMLButtonElement>) {
  const rootEl = document.documentElement;
  const reduced = Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  if (reduced) {
    apply();
    return;
  }

  const rect = event?.currentTarget?.getBoundingClientRect();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48;
  const y = rect ? rect.top + rect.height / 2 : 36;
  const maxR =
    Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 24;

  rootEl.style.setProperty("--theme-reveal-x", `${Math.round(x)}px`);
  rootEl.style.setProperty("--theme-reveal-y", `${Math.round(y)}px`);
  rootEl.style.setProperty("--theme-reveal-r", `${Math.round(maxR)}px`);
  rootEl.dataset.themeVt = "true";

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void>; ready?: Promise<void> };
  };
  if (typeof doc.startViewTransition === "function") {
    let fellBack = false;
    const vt = doc.startViewTransition(() => {
      flushSync(apply);
    });
    vt.ready?.catch(() => {
      if (!fellBack) {
        fellBack = true;
        runThemeFadeFallback(apply);
      }
    });
    vt.finished
      .catch(() => {})
      .finally(() => {
        delete rootEl.dataset.themeVt;
      });
    return;
  }

  runThemeFadeFallback(apply);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<SiteTheme>(() => resolveInitialTheme());

  const commitTheme = useCallback((next: SiteTheme) => {
    setThemeState(next);
    localStorage.setItem(THEME_STORAGE_KEY, next);
    applySiteTheme(next);
  }, []);

  const setTheme = useCallback(
    (next: SiteTheme) => {
      commitTheme(next);
    },
    [commitTheme]
  );

  const [design, setDesignState] = useState<SiteDesign>(() => resolveInitialDesign());

  const setDesign = useCallback((next: SiteDesign) => {
    setDesignState(next);
    saveSiteDesign(next);
    applySiteDesign(next);
    // A picker choice is a preference: it is saved above and always wins from now on.
    trackDesignSwitch(next);
  }, []);

  useEffect(() => {
    applySiteDesign(design);
  }, [design]);

  const toggleTheme = useCallback(
    (event?: MouseEvent<HTMLButtonElement>) => {
      const next: SiteTheme = theme === "dark" ? "light" : "dark";
      applyCircularThemeReveal(() => commitTheme(next), event);
    },
    [commitTheme, theme]
  );

  useEffect(() => {
    applySiteTheme(theme);
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      cardScheme: cardColorScheme(theme),
      setTheme,
      toggleTheme,
      design,
      setDesign,
    }),
    [design, setDesign, setTheme, theme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
