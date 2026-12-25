import { useTheme } from "@/theme/ThemeProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const actionLabel = isDark ? "Switch to Daylight light mode" : "Switch to Midnight dark mode";

  return (
    <button
      type="button"
      onClick={(event) => toggleTheme(event)}
      data-theme-current={theme}
      className={`theme-toggle inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface-wash)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${className}`}
      aria-label={actionLabel}
      title={actionLabel}
    >
      <svg
        key={theme}
        className="theme-toggle__icon"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="3.6" />
            <path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.85 1.85M16.85 16.85l1.85 1.85M5.3 18.7l1.85-1.85M16.85 7.15l1.85-1.85" />
          </>
        ) : (
          <>
            <path d="M19.8 14.3A7.8 7.8 0 0 1 9.7 4.2a7.8 7.8 0 1 0 10.1 10.1Z" />
            <path d="M17.5 3.5v4M15.5 5.5h4" />
          </>
        )}
      </svg>
    </button>
  );
}
