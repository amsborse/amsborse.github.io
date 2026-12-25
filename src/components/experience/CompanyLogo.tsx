/**
 * Refined monochrome/accent SVG company marks for Experience and Home stops.
 * Uses CSS design tokens so Dark and Light themes remain harmonious.
 */
interface CompanyLogoProps {
  companyId: string;
  size?: "sm" | "md";
}

function LogoGlyph({ companyId }: { companyId: string }) {
  switch (companyId) {
    case "microsoft":
      return (
        <svg viewBox="0 0 24 24" className="h-[62%] w-[62%]" fill="none">
          <rect x="3" y="3" width="8" height="8" rx="0.6" fill="#F25022" />
          <rect x="13" y="3" width="8" height="8" rx="0.6" fill="#7FBA00" />
          <rect x="3" y="13" width="8" height="8" rx="0.6" fill="#00A4EF" />
          <rect x="13" y="13" width="8" height="8" rx="0.6" fill="#FFB900" />
        </svg>
      );
    case "amazon":
      return (
        <svg viewBox="0 0 24 24" className="h-[68%] w-[68%]" fill="none">
          <text
            x="12"
            y="14.2"
            textAnchor="middle"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="14.5"
            fontWeight="700"
            fill="currentColor"
          >
            a
          </text>
          <path
            d="M4.5 16.6c4.2 3.1 10.2 3.2 14.5.4"
            stroke="var(--color-accent)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M17.3 15.8l2.1 1-.8 2.2"
            stroke="var(--color-accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "liquiron":
      return (
        <svg viewBox="0 0 24 24" className="h-[64%] w-[64%]" fill="none">
          <path
            d="M12 3.5c2.9 4.1 6 7.5 6 11a6 6 0 1 1-12 0c0-3.5 3.1-6.9 6-11Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.6 15.4a3 3 0 0 0 3.2 2.2"
            stroke="var(--color-accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "persistent":
      return (
        <svg viewBox="0 0 24 24" className="h-[66%] w-[66%]" fill="none">
          <polygon
            points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon
            points="12,7 16.5,9.6 16.5,14.4 12,17 7.5,14.4 7.5,9.6"
            fill="var(--color-accent-soft)"
            stroke="var(--color-accent)"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-[56%] w-[56%]" fill="none">
          <circle cx="12" cy="12" r="5" stroke="var(--color-accent)" strokeWidth="1.6" />
        </svg>
      );
  }
}

export function CompanyLogo({ companyId, size = "md" }: CompanyLogoProps) {
  const dim = size === "sm" ? "h-8 w-8 rounded-lg" : "h-10 w-10 rounded-xl";
  return (
    <span
      className={`company-logo ${dim} inline-flex shrink-0 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)]`}
      aria-hidden="true"
    >
      <LogoGlyph companyId={companyId} />
    </span>
  );
}
