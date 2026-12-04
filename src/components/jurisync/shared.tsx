import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, FileSearch, LoaderCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { evidenceWarning } from "@/lib/jurisync";
import type { ReactNode } from "react";
export function Brand() {
  return (
    <div className="brand">
      <span className="brand-mark">
        <ShieldCheck strokeWidth={1.8} />
      </span>
      <span>
        JuriSync<span className="text-primary">.</span>
      </span>
    </div>
  );
}
export function PageHeading({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 no-print">{children}</div>
    </div>
  );
}
export function Status({ children, tone = "neutral" }: { children: ReactNode; tone?: string }) {
  return <span className={`status ${tone}`}>{children}</span>;
}
export function EvidenceBanner() {
  return (
    <div className="evidence-banner">
      <AlertTriangle className="size-4 shrink-0 mt-0.5" />
      <div>
        <strong>{evidenceWarning}</strong>
        <p>Illustrative assessment only. No live AI or verified legal retrieval is connected.</p>
      </div>
    </div>
  );
}
export function EmptyAnalysis() {
  return (
    <div className="panel empty-state">
      <FileSearch size={38} />
      <h2>No analysis selected</h2>
      <p>Feature assessments and supporting evidence will appear here.</p>
      <Button asChild>
        <Link to="/analyzer">
          Analyze a feature <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
export function LoadingWorkspace() {
  return (
    <div role="status" className="empty-state" aria-live="polite">
      <LoaderCircle className="animate-spin" size={28} />
      <p>Loading workspace…</p>
    </div>
  );
}
export function DetailBlock({
  title,
  items,
  children,
}: {
  title: string;
  items?: string[];
  children?: ReactNode;
}) {
  return (
    <section className="panel detail-block">
      <h2>{title}</h2>
      {items && (
        <ul>
          {items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      )}
      {children}
    </section>
  );
}
