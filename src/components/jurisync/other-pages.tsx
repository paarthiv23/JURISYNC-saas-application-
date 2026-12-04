import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Download,
  FileText,
  FlaskConical,
  GitCompareArrows,
  Network,
  Play,
  Printer,
  Save,
  ScanLine,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { architecturesFor, evidenceWarning, frameworks, rights } from "@/lib/jurisync";
import heroAsset from "@/assets/jurisync-architecture.png.asset.json";
import { Brand, DetailBlock, EmptyAnalysis, PageHeading, Status } from "./shared";
import { useAnalyses } from "./store";
export function AmendmentSimulator() {
  const [previous, setPrevious] = useState("Support access is reviewed quarterly.");
  const [updated, setUpdated] = useState(
    "Support access requires prior approval, a 30-day access review, and a retained audit trail.",
  );
  const [ran, setRan] = useState(false);
  const [error, setError] = useState("");
  return (
    <>
      <PageHeading
        title="Amendment Simulator"
        description="Compare hypothetical policy changes and explore their engineering impact."
      >
        <Status tone="violet">
          <FlaskConical size={12} />
          Simulated example
        </Status>
      </PageHeading>
      <div className="evidence-banner">
        <FlaskConical className="size-4 shrink-0" />
        <p>
          This is a hypothetical internal policy amendment, not a real change to legislation.
          Comparison is a simple text difference, not AI legal interpretation.
        </p>
      </div>
      <div className="detail-grid">
        <section className="panel p-6">
          <div className="field">
            <label htmlFor="previous">Previous version</label>
            <textarea
              id="previous"
              value={previous}
              onChange={(e) => {
                setPrevious(e.target.value);
                setRan(false);
                setError("");
              }}
            />
          </div>
        </section>
        <section className="panel p-6">
          <div className="field">
            <label htmlFor="updated">Updated version</label>
            <textarea
              id="updated"
              value={updated}
              onChange={(e) => {
                setUpdated(e.target.value);
                setRan(false);
                setError("");
              }}
            />
          </div>
        </section>
      </div>
      <Button
        className="my-6"
        onClick={() => {
          if (!previous.trim() || !updated.trim()) {
            setError("Both versions are required.");
            return;
          }
          setError("");
          setRan(true);
        }}
      >
        <GitCompareArrows />
        Compare versions
      </Button>
      {error && (
        <p role="alert" className="text-destructive text-sm mb-5">
          {error}
        </p>
      )}
      {ran && (
        <div className="detail-grid fade-in">
          <DetailBlock title="Changed obligations">
            <Status tone="violet">Simulated comparison</Status>
            <p className="mt-3">
              {previous === updated ? "No text changes detected." : `Previous text: ${previous}`}
            </p>
            {previous !== updated && <p className="mt-3">Updated text: {updated}</p>}
          </DetailBlock>
          <DetailBlock
            title="Affected features"
            items={
              previous === updated
                ? ["No text change detected; no impact inferred."]
                : [
                    "Cross-border healthcare support — illustrative example",
                    "Foreign auditor access — illustrative example",
                  ]
            }
          />
          <DetailBlock
            title="Affected controls"
            items={
              previous === updated
                ? ["No control change inferred."]
                : [
                    "Access approval workflow — review against updated text",
                    "Periodic access certification — verify frequency",
                    "Audit trail retention — define scope and duration",
                  ]
            }
          />
          <DetailBlock title="Impact assessment">
            <p>
              {previous === updated
                ? "No change detected."
                : "Potential operational impact requires manual review. Assess access controls, ownership, implementation effort, and applicable mandatory rights before adopting the updated policy."}
            </p>
            <p className="mt-4">Simulated only. No statutory obligation is created or replaced.</p>
          </DetailBlock>
        </div>
      )}
    </>
  );
}
export function Reports() {
  const { active, analyses, select, rightsStatus, selectedArchitecture } = useAnalyses();
  if (!active) return <EmptyAnalysis />;
  function download() {
    const report = {
      label: "JuriSync illustrative assessment — not legal advice",
      evidenceStatus: "INSUFFICIENT VERIFIED LEGAL EVIDENCE — Legal verification required.",
      analysis: active,
      architectureAlternatives: active ? architecturesFor(active.feature) : [],
      selectedArchitecture,
      rightsAssessment: rights.map((r) => ({
        right: r,
        status: rightsStatus[r] ?? "Not Verified",
      })),
    };
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(report, null, 2)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "jurisync-illustrative-report.json";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <>
      <PageHeading
        title="Assessment report"
        description="A decision-ready record of the feature, evidence gaps, and possible design approaches."
      >
        <Button variant="outline" onClick={download}>
          <Download />
          Export report
        </Button>
        <Button onClick={() => window.print()}>
          <Printer />
          Print / Save PDF
        </Button>
      </PageHeading>
      <div className="field max-w-lg mb-6 no-print">
        <label htmlFor="report-feature">Feature assessment</label>
        <select id="report-feature" value={active.id} onChange={(e) => select(e.target.value)}>
          {analyses.map((a) => (
            <option value={a.id} key={a.id}>
              {a.feature.name}
              {a.demo ? " · Demo" : ""}
            </option>
          ))}
        </select>
      </div>
      <div className="panel p-7 mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="eyebrow">JURISYNC · ASSESSMENT REPORT</span>
            <h2 className="text-[22px] font-bold mt-3">{active.feature.name}</h2>
            <p className="text-[12px] text-muted-foreground mt-4 leading-7">
              {active.feature.description}
            </p>
          </div>
          <Status tone="warning">Illustrative · Needs legal review</Status>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-6 text-[11px]">
          {[
            ["Industry", active.feature.industry],
            ["Data types", active.feature.dataTypes],
            ["Retention", active.feature.retention || "Not specified"],
            ["Collection", active.feature.collection],
            ["Storage", active.feature.storage],
            ["Access", active.feature.access],
            ["Data subjects", active.feature.subjects],
            ["Purpose", active.feature.purpose],
            ["Evidence status", "Unverified"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="eyebrow">{k}</p>
              <p className="mt-2">{v}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="detail-grid">
        <DetailBlock
          title="Applicability assessment"
          items={active.frameworks.map(
            (f) => `${f} — candidate only; verify scope and current legal text.`,
          )}
        />
        <DetailBlock
          title="Conflict analysis"
          items={active.conflicts.map(
            (c) => `${c.regulation}: ${c.classification}. ${c.potential}`,
          )}
        />
        <DetailBlock
          title="Architecture alternatives"
          items={architecturesFor(active.feature).map(
            (a) => `${a.label}: ${a.name} — ${a.summary}`,
          )}
        >
          <p>Selected for review: {selectedArchitecture ?? "No alternative selected"}.</p>
          <p className="mt-4">Possible designs only; no guaranteed legal compliance.</p>
        </DetailBlock>
        <DetailBlock
          title="Rights assessment"
          items={rights.map((r) => `${r}: ${rightsStatus[r] ?? "Not Verified"}`)}
        />
        <DetailBlock title="Evidence status">
          <p>
            No verified legal citations, source URLs, or effective dates are connected. Every claim
            is unverified.
          </p>
        </DetailBlock>
        <DetailBlock title="Recommended next steps" items={active.nextSteps} />
        <DetailBlock title="Missing information" items={active.missing} />
        <DetailBlock title="Proposed controls">
          <p>{active.feature.controls || "No controls provided."}</p>
        </DetailBlock>
      </div>
      <p className="text-[10px] text-muted-foreground leading-6 mt-7 border-t border-border pt-5">
        JuriSync · Where Law Meets Engineering. This illustrative assessment supports review and is
        not legal advice. Exported reports retain all evidence warnings.
      </p>
    </>
  );
}
export function Settings() {
  const { workspaceName, setWorkspaceName, reset } = useAnalyses();
  const [name, setName] = useState(workspaceName);
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  return (
    <>
      <PageHeading
        title="Workspace settings"
        description="Manage your presentation workspace and session data."
      />
      <div className="max-w-3xl space-y-6">
        <section className="panel p-6" aria-labelledby="legal-info">
          <h2 id="legal-info" className="font-bold text-[15px] mb-3">
            About · Legal information
          </h2>
          <p className="text-[13px] text-muted-foreground leading-relaxed">
            {evidenceWarning} JuriSync assessments are simulated and illustrative. No live AI or
            verified legal retrieval is connected, legal evidence has not been independently
            verified, and architecture options are not guarantees of compliance.
          </p>
        </section>
        <section className="panel p-6">
          <h2 className="font-bold text-[15px] mb-5">Workspace details</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) {
                setError("Enter a workspace name, not only spaces.");
                return;
              }
              setError("");
              setWorkspaceName(name.trim());
              toast.success("Workspace name updated for this session.");
            }}
          >
            <div className="field">
              <label htmlFor="workspace-name">Workspace name</label>
              <input
                required
                maxLength={50}
                id="workspace-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
              />
            </div>
            {error && (
              <p role="alert" className="text-destructive text-sm mt-3">
                {error}
              </p>
            )}
            <Button className="mt-5" type="submit">
              <Save />
              Save changes
            </Button>
          </form>
        </section>
        <section className="panel detail-block">
          <h2>Connection status</h2>
          <div className="space-y-4">
            {["AI analysis", "Verified legal retrieval", "Persistent storage"].map((s) => (
              <div className="flex justify-between border-b border-border pb-3 text-[12px]" key={s}>
                <span>{s}</span>
                <Status>Not connected</Status>
              </div>
            ))}
          </div>
          <p className="mt-5">
            This MVP uses illustrative local assessments. Workspace changes and analyses remain
            available during this session and reset when the page is refreshed.
          </p>
        </section>
        <section className="panel detail-block">
          <h2>Clear session data</h2>
          <p>
            Remove all demo and session analyses. You can create a new assessment from the Feature
            Analyzer.
          </p>
          <Button
            variant="outline"
            className="mt-5 text-destructive"
            onClick={() => setConfirm(true)}
          >
            <Trash2 />
            Clear analyses
          </Button>
        </section>
      </div>
      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent>
          <DialogTitle>Clear all analyses?</DialogTitle>
          <DialogDescription>
            This removes all analyses from the current session, including demo records.
          </DialogDescription>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setConfirm(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                reset();
                setConfirm(false);
                toast.success("All session analyses cleared.");
              }}
            >
              Clear analyses
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function Welcome() {
  const { loadDemo } = useAnalyses();
  return (
    <div>
      <header className="bg-sidebar flex items-center justify-between px-[7%] py-6 gap-5">
        <Link to="/">
          <Brand />
        </Link>
        <nav className="flex items-center gap-5 text-[12px] text-sidebar-foreground">
          <Link className="hidden sm:block hover:text-inverse" to="/intelligence">
            Legal frameworks
          </Link>
          <Link className="hidden md:block hover:text-inverse" to="/architecture">
            Architecture Lab
          </Link>
          <Button asChild>
            <Link to="/">
              Open workspace <ArrowUpRight />
            </Link>
          </Button>
        </nav>
      </header>
      <section className="landing-hero">
        <img
          src={heroAsset.url}
          alt="Contemporary glass architecture alongside monumental courthouse columns"
        />
        <div className="landing-content">
          <span className="text-[11px] uppercase font-semibold">Where Law Meets Engineering.</span>
          <h1>JuriSync</h1>
          <h2>Resolve Regulatory Conflicts Before They Become Business Risks.</h2>
          <p>
            Connect product decisions with regulatory questions. Explore legal obligations, compare
            potential conflicts, and turn uncertainty into actionable engineering choices.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/analyzer">
                Get Started <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link to="/results" onClick={loadDemo}>
                <FlaskConical />
                Try the demo
              </Link>
            </Button>
          </div>
          <p className="text-[10px]">
            Hackathon MVP · Illustrative assessments · Legal verification required
          </p>
        </div>
      </section>
      <section className="landing-band border-b border-border">
        <div className="flex gap-6 flex-wrap items-center justify-between">
          <p className="eyebrow">SUPPORTED LEGAL FRAMEWORKS</p>
          {frameworks.map((f) => (
            <Link
              key={f.name}
              to="/intelligence"
              className="text-[14px] font-bold hover:text-primary"
            >
              {f.name}
            </Link>
          ))}
        </div>
      </section>
      <section className="landing-band">
        <span className="eyebrow">FROM QUESTION TO DESIGN</span>
        <h2 className="font-bold text-[28px] mt-3 mb-8">One feature. A clearer path forward.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-9">
          {[
            {
              icon: ScanLine,
              title: "01 · Describe your feature",
              text: "Bring together your data, jurisdictions, access arrangements, and proposed safeguards.",
              to: "/analyzer" as const,
            },
            {
              icon: GitCompareArrows,
              title: "02 · Review potential conflicts",
              text: "Compare regulatory questions while keeping evidence gaps and applicability explicit.",
              to: "/conflicts" as const,
            },
            {
              icon: Network,
              title: "03 · Explore architecture",
              text: "Evaluate technical controls, limitations, and residual risks before legal review.",
              to: "/architecture" as const,
            },
          ].map((x) => (
            <Link key={x.title} to={x.to} className="border-t border-border pt-6">
              <x.icon className="text-primary mb-5 size-7" />
              <h3 className="text-[15px] font-bold">{x.title}</h3>
              <p className="text-[13px] text-muted-foreground leading-7 mt-3">{x.text}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="landing-band bg-primary-soft">
        <h2 className="text-[24px] font-bold mb-8">Evidence first. Rights intact.</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <ShieldCheck className="text-success mb-4" />
            <h3 className="text-[15px] font-bold">Protect mandatory rights</h3>
            <p className="text-[13px] leading-7 text-muted-foreground mt-3">
              Review access, correction, erasure, consent, security, and retention without hiding
              legal trade-offs.
            </p>
          </div>
          <div>
            <BookOpen className="text-violet mb-4" />
            <h3 className="text-[15px] font-bold">Make uncertainty visible</h3>
            <p className="text-[13px] leading-7 text-muted-foreground mt-3">
              Every claim carries an evidence status. No invented citations. No implied compliance.
              No simulated AI presented as real.
            </p>
          </div>
        </div>
      </section>
      <footer className="px-[7%] py-7 border-t border-border flex flex-wrap justify-between gap-4 text-[11px] text-muted-foreground">
        <span>JuriSync · Where Law Meets Engineering.</span>
        <span>Illustrative decision support, not legal advice.</span>
        <Link to="/">
          Open workspace <ArrowRight className="inline size-3" />
        </Link>
      </footer>
    </div>
  );
}
