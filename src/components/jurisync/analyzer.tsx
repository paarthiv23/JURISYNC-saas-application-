import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  FileText,
  FlaskConical,
  Globe2,
  LoaderCircle,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  assessFeature,
  blankFeature,
  demoFeature,
  validateFeature,
  type Feature,
} from "@/lib/jurisync";
import { DetailBlock, EmptyAnalysis, EvidenceBanner, PageHeading, Status } from "./shared";
import { useAnalyses } from "./store";
const countries = ["India", "United States", "European Union", "California", "Canada", "Other"];
export function Analyzer({ demo = false }: { demo?: boolean }) {
  const [feature, setFeature] = useState<Feature>(demo ? { ...demoFeature } : { ...blankFeature });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { add, loadDemo } = useAnalyses();
  const navigate = useNavigate();
  const update = <K extends keyof Feature>(key: K, value: Feature[K]) => {
    setFeature((prev) => ({ ...prev, [key]: value }));
    setError("");
  };
  const field = (key: keyof Feature, label: string, required = false, textarea = false) => (
    <div className="field">
      <label htmlFor={key}>
        {label}
        {required && <span className="text-destructive"> *</span>}
      </label>
      {textarea ? (
        <textarea
          id={key}
          required={required}
          value={String(feature[key])}
          onChange={(e) => update(key, e.target.value)}
        />
      ) : (
        <input
          id={key}
          required={required}
          value={String(feature[key])}
          onChange={(e) => update(key, e.target.value)}
        />
      )}
    </div>
  );
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError("");
    const validationError = validateFeature(feature);
    if (validationError) {
      setError(validationError);
      return;
    }
    setBusy(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 850));
      add(assessFeature({ ...feature }, `analysis-${crypto.randomUUID()}`, false));
      await navigate({ to: "/results" });
    } catch {
      setError("The illustrative assessment could not be created. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <PageHeading
        title="Feature Analyzer"
        description="Start with your feature. Bring its data flows and regulatory questions into focus."
      >
        <Button
          variant="outline"
          disabled={busy}
          onClick={() => {
            setFeature({ ...demoFeature });
            setError("");
          }}
        >
          <FlaskConical />
          Load demo scenario
        </Button>
      </PageHeading>
      <EvidenceBanner />
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_260px] gap-6">
        <form className="panel" onSubmit={submit} aria-busy={busy}>
          <fieldset disabled={busy} className="contents">
            <section className="form-section">
              <h2>
                <ScanLine />
                01 · Feature overview
              </h2>
              <div className="space-y-5">
                {field("name", "Feature name", true)}
                {field("description", "Feature description", true, true)}
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="industry">Industry</label>
                    <select
                      id="industry"
                      value={feature.industry}
                      onChange={(e) => update("industry", e.target.value)}
                    >
                      {[
                        "Healthcare",
                        "Technology",
                        "Finance",
                        "Retail",
                        "Human Resources",
                        "Other",
                      ].map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  </div>
                  {field("purpose", "Processing purpose", true)}
                </div>
              </div>
            </section>
            <section className="form-section">
              <h2>
                <FileText />
                02 · Data & people
              </h2>
              <div className="form-grid">
                {field("dataTypes", "Data types", true)}
                {field("subjects", "Data subjects", true)}
                {field("retention", "Data retention period")}
                <div className="field">
                  <label htmlFor="sensitive">Sensitive data</label>
                  <label className="flex items-center gap-3 border border-input rounded-md px-3 h-[39px]">
                    <input
                      className="size-4 accent-primary"
                      id="sensitive"
                      type="checkbox"
                      checked={feature.sensitive}
                      onChange={(e) => update("sensitive", e.target.checked)}
                    />
                    <span className="font-normal text-[12px]">Includes sensitive information</span>
                  </label>
                </div>
              </div>
            </section>
            <section className="form-section">
              <h2>
                <Globe2 />
                03 · Locations & access
              </h2>
              <div className="form-grid">
                {(["collection", "storage", "access"] as const).map((key) => (
                  <div className="field" key={key}>
                    <label htmlFor={key}>
                      {key === "collection"
                        ? "Data collection country"
                        : key === "storage"
                          ? "Data storage country"
                          : "Data access country"}
                    </label>
                    <select
                      id={key}
                      value={feature[key]}
                      onChange={(e) => update(key, e.target.value)}
                    >
                      {countries.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                ))}
                <div className="field">
                  <span className="text-[12px] font-semibold">Access arrangements</span>
                  {(["transfers", "thirdParty"] as const).map((key) => (
                    <label key={key} className="flex gap-2 items-center text-[12px]">
                      <input
                        type="checkbox"
                        className="size-4 accent-primary"
                        checked={feature[key]}
                        onChange={(e) => update(key, e.target.checked)}
                      />
                      <span className="font-normal">
                        {key === "transfers" ? "Cross-border transfers" : "Third-party access"}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </section>
            <section className="form-section">
              <h2>
                <ShieldCheck />
                04 · Security controls
              </h2>
              {field("controls", "Proposed security controls", false, true)}
            </section>
          </fieldset>
          <div className="p-6 flex items-center justify-between gap-4 flex-wrap">
            <span className="text-[10px] text-muted-foreground" role="status">
              {busy ? "Creating simulated assessment…" : "Session-only · illustrative assessment"}
            </span>
            <Button type="submit" disabled={busy}>
              {busy ? <LoaderCircle className="animate-spin" /> : <ScanLine />}
              {busy ? "Assessing feature…" : "Analyze Feature"}
              {!busy && <ArrowRight />}
            </Button>
            {error && (
              <p role="alert" className="w-full text-destructive text-sm">
                {error}
              </p>
            )}
          </div>
        </form>
        <aside className="space-y-5">
          <section className="panel detail-block">
            <Status tone="violet">
              <FlaskConical size={11} /> DEMONSTRATION
            </Status>
            <h2 className="mt-4">Cross-border healthcare</h2>
            <p>{demoFeature.description}</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-5 w-full"
              disabled={busy}
              onClick={async () => {
                try {
                  loadDemo();
                  await navigate({ to: "/results" });
                } catch {
                  setError("The demo could not be opened. Please try again.");
                }
              }}
            >
              Run healthcare demo <ArrowRight />
            </Button>
          </section>
          <section className="detail-block">
            <h2>Assessment scope</h2>
            <ul>
              <li>Relevant jurisdictions</li>
              <li>Potentially applicable frameworks</li>
              <li>Questions requiring evidence</li>
              <li>Possible technical safeguards</li>
            </ul>
            <p className="mt-5">
              Location alone does not establish a framework’s applicability or a regulatory
              conflict.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
export function Results() {
  const { active } = useAnalyses();
  if (!active) return <EmptyAnalysis />;
  return (
    <>
      <PageHeading title="Analysis results" description={active.feature.name}>
        <Status tone="warning">Needs legal review</Status>
        <Button asChild>
          <Link to="/conflicts">
            Open conflict matrix <ArrowRight />
          </Link>
        </Button>
      </PageHeading>
      <EvidenceBanner />
      <section className="panel detail-block mb-6">
        <div className="flex gap-3 flex-wrap mb-4">
          <Status tone="blue">{active.demo ? "Demo scenario" : "Illustrative assessment"}</Status>
          <Status tone="violet">{active.feature.industry}</Status>
          <Status tone="warning">Risk: {active.risk}</Status>
        </div>
        <h2>Feature summary</h2>
        <p>{active.feature.description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">
          {[
            ["Collection", active.feature.collection],
            ["Storage", active.feature.storage],
            ["Access", active.feature.access],
          ].map(([label, value]) => (
            <div key={label}>
              <span className="eyebrow">{label}</span>
              <p className="font-semibold text-foreground mt-1">{value}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="detail-grid">
        <DetailBlock title="Relevant jurisdictions" items={active.jurisdictions} />
        <DetailBlock title="Potentially applicable frameworks">
          <div className="flex flex-wrap gap-2 mb-3">
            {active.frameworks.map((f) => (
              <Status tone="blue" key={f}>
                {f}
              </Status>
            ))}
          </div>
          <p>
            Candidate frameworks only. Territorial and entity-specific scope require verification.
          </p>
          {active.frameworks.length === 0 && (
            <p>No supported framework identified from the supplied locations.</p>
          )}
        </DetailBlock>
        <DetailBlock
          title="Legal obligations to verify"
          items={active.conflicts.map((c) => `${c.regulation}: ${c.obligation}`)}
        />
        <DetailBlock
          title="Potential regulatory conflicts"
          items={active.conflicts.map((c) => `${c.regulation}: ${c.potential}`)}
        />
        <DetailBlock title="Missing information" items={active.missing} />
        <DetailBlock title="Recommended next steps" items={active.nextSteps} />
      </div>
      <div className="flex flex-wrap gap-3 mt-6 no-print">
        <Button asChild variant="outline">
          <Link to="/architecture">
            Explore architecture <ArrowRight />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/reports">
            View report <FileText />
          </Link>
        </Button>
      </div>
    </>
  );
}
