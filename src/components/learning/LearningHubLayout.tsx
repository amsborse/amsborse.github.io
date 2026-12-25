import { Link } from "react-router-dom";
import { ReactNode } from "react";
import { Seo } from "@/components/Seo";
import { HUB_PAGE_CONTAINER } from "@/components/InteractiveCard";
import { PageStage, type PageMotif } from "@/components/stage/PageStage";

type BlobVariant = "indigo" | "blue" | "purple";

const BLOB_CLASSES: Record<BlobVariant, { top: string; bottom: string }> = {
  indigo: {
    top: "bg-[radial-gradient(closest-side,rgba(242,169,59,0.06),transparent_72%)]",
    bottom: "bg-[radial-gradient(closest-side,rgba(16,185,129,0.05),transparent_72%)]",
  },
  blue: {
    top: "bg-[radial-gradient(closest-side,rgba(59,130,246,0.09),transparent_72%)]",
    bottom: "bg-[radial-gradient(closest-side,rgba(20,184,166,0.09),transparent_72%)]",
  },
  purple: {
    top: "bg-[radial-gradient(closest-side,rgba(242,169,59,0.06),transparent_72%)]",
    bottom: "bg-[radial-gradient(closest-side,rgba(16,185,129,0.05),transparent_72%)]",
  },
};

type LearningHubLayoutProps = {
  seo: { title: string; description: string; path: string };
  eyebrow: string;
  title: string;
  description: string;
  backLink?: { to: string; label: string };
  blobVariant?: BlobVariant;
  toolbar?: ReactNode;
  headerMb?: string;
  motif?: PageMotif;
  children: ReactNode;
};

export function LearningHubLayout({
  seo,
  eyebrow,
  title,
  description,
  backLink,
  blobVariant = "indigo",
  toolbar,
  headerMb = "mb-12",
  motif,
  children,
}: LearningHubLayoutProps) {
  const blobs = BLOB_CLASSES[blobVariant];

  return (
    <>
      <Seo title={seo.title} description={seo.description} path={seo.path} />

      <div className={`hub-page${seo.path === "/learning" ? " learning-page page-depth" : ""}`}>
        <div
          className={`absolute top-[-10%] left-[-15%] w-[60vw] h-[60vw] rounded-full ${blobs.top} pointer-events-none`}
        />
        <div
          className={`absolute bottom-[-10%] right-[-15%] w-[50vw] h-[50vw] rounded-full ${blobs.bottom} pointer-events-none`}
        />

        <div className={HUB_PAGE_CONTAINER}>
          {backLink ? (
            <Link
              to={backLink.to}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors mb-10"
            >
              {backLink.label}
            </Link>
          ) : null}

          {motif ? (
            <PageStage motif={motif} eyebrow={eyebrow} title={title} lede={description} />
          ) : (
            <header className={`text-center ${headerMb}`}>
              <p className="hub-header-enter text-[0.6875rem] font-mono tracking-[0.25em] uppercase text-[var(--color-gold)] mb-3">
                {eyebrow}
              </p>
              <h1 className="hub-header-enter hub-header-enter--1 hub-title text-[2.25rem] sm:text-[3.25rem]">
                {title}
              </h1>
              <p className="hub-header-enter hub-header-enter--2 mt-4 text-sm max-w-xl mx-auto text-[var(--color-body)] leading-relaxed">
                {description}
              </p>
            </header>
          )}

          {toolbar}

          {children}
        </div>
      </div>
    </>
  );
}
