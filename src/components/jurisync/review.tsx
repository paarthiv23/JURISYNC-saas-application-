import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  Download,
  Eye,
  Filter,
  GitCompareArrows,
  Globe2,
  LockKeyhole,
  Network,
  Search,
  Server,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  architecturesFor,
  classifications,
  frameworks,
  rights,
  type Conflict,
} from "@/lib/jurisync";
import { DetailBlock, EmptyAnalysis, EvidenceBanner, PageHeading, Status } from "./shared";
import { useAnalyses } from "./store";
export function ConflictMatrix() {
  const { active } = useAnalyses();
  const [query, setQuery] = useState("");
  const [classification, setClassification] = useState("All classifications");
  const [selected, setSelected] = useState<Conflict | null>(null);
  if (!active) return <EmptyAnalysis />;
  const rows = active.conflicts.filter(
    (c) =>
      `${c.regulation} ${c.obligation} ${c.potential}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (classification === "All classifications" || c.classification === classification),
  );
  return (
    <>
      <PageHeading
        title="Conflict Matrix"
        description={`Side-by-side regulatory questions · ${active.feature.name}`}
      >
        <Button asChild>
          <Link to="/architecture">
            <Network />
            Explore architecture
          </Link>
        </Button>
      </PageHeading>
      <EvidenceBanner />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Candidate frameworks", value: active.frameworks.length, tone: "blue" },
          { label: "Verified direct conflicts", value: 0, tone: "success" },
          { label: "Insufficient evidence", value: active.conflicts.length, tone: "warning" },
        ].map((x) => (
          <div className="panel p-5" key={x.label}>
            <p className="text-[11px] text-muted-foreground">{x.label}</p>
            <p className="text-2xl font-bold mt-2">{x.value}</p>
          </div>
        ))}
      </div>
      <div className="panel">
        <div className="flex flex-wrap gap-3 p-5 items-center">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
            <input
              aria-label="Search conflicts"
              className="search-input pl-10"
              placeholder="Search regulations, obligations…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            aria-label="Filter conflict classification"
            className="filter-select sm:w-[220px]"
            value={classification}
            onChange={(e) => setClassification(e.target.value)}
          >
            <option>All classifications</option>
            {classifications.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="table-scroll">
          <table className="data-table min-w-[1100px]">
            <thead>
              <tr>
                {[
                  "Regulation",
                  "Provision",
                  "Legal obligation",
                  "Potential conflict",
                  "Classification",
                  "Evidence",
                  "Recommended action",
                  "",
                ].map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id}>
                  <td className="font-semibold">{c.regulation}</td>
                  <td className="text-muted-foreground">{c.provision}</td>
                  <td className="max-w-[190px] leading-5">{c.obligation}</td>
                  <td className="max-w-[220px] leading-5">{c.potential}</td>
                  <td>
                    <Status tone="warning">{c.classification}</Status>
                  </td>
                  <td>
                    <Status>{c.evidence}</Status>
                  </td>
                  <td className="max-w-[180px] leading-5">{c.action}</td>
                  <td>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`View ${c.regulation} conflict details`}
                      title="View details"
                      onClick={() => setSelected(c)}
                    >
                      <Eye />
                    </Button>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center text-muted-foreground py-12">
                    No matching conflicts.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-5 flex gap-2 text-[11px] text-muted-foreground leading-6">
        <ShieldCheck size={17} className="shrink-0 mt-0.5" />
        Local storage and foreign audit access are not automatically contradictory. A direct
        conflict requires verified, incompatible legal duties.
      </div>
      <Dialog
        open={!!selected}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{selected?.regulation} · conflict details</DialogTitle>
          <DialogDescription>Illustrative legal review question</DialogDescription>
          {selected && (
            <>
              <Status tone="warning">{selected.classification}</Status>
              <div className="space-y-4 text-[12px] leading-6">
                <p>
                  <strong>Obligation to verify:</strong> {selected.obligation}
                </p>
                <p>
                  <strong>Assessment:</strong> {selected.potential}
                </p>
                <p>
                  <strong>Evidence:</strong> No verified provision or source URL connected.
                </p>
                <p>
                  <strong>Next action:</strong> {selected.action}
                </p>
              </div>
              <Button asChild>
                <Link to="/evidence">
                  Review evidence <ArrowRight />
                </Link>
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
export function ArchitectureLab() {
  const {
    active,
    selectedArchitecture: selected,
    setSelectedArchitecture: setSelected,
  } = useAnalyses();
  if (!active) return <EmptyAnalysis />;
  return (
    <>
      <PageHeading
        title="Architecture Lab"
        description={`Engineering alternatives · ${active.feature.name}`}
      >
        <Button asChild variant="outline">
          <Link to="/rights">
            <ShieldCheck />
            Review statutory rights
          </Link>
        </Button>
      </PageHeading>
      <EvidenceBanner />
      <p className="text-[12px] text-muted-foreground mb-6">
        Illustrative design approaches for the selected data flow, not guaranteed legally compliant
        solutions. Applicability and implementation require review.
      </p>
      <div className="detail-grid">
        {architecturesFor(active.feature).map((a, i) => (
          <section className="panel" key={a.name}>
            <div className="p-6">
              <Status tone={i === 0 ? "blue" : "violet"}>{a.label}</Status>
              <h2 className="font-bold text-[18px] mt-4">{a.name}</h2>
              <p className="text-[12px] text-muted-foreground mt-2 leading-6">{a.summary}</p>
            </div>
            <div className="diagram">
              {a.nodes.map((node, n) => (
                <div className="contents" key={node}>
                  {n > 0 && <ArrowRight className="text-muted-foreground size-4 shrink-0" />}
                  <div className="diagram-node">
                    {n === 0 ? <Database /> : n === 1 ? <LockKeyhole /> : <Globe2 />}
                    {node}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6 space-y-6">
              {[
                ["Technical controls", a.controls],
                ["Benefits", a.benefits],
                ["Limitations", a.limitations],
                ["Residual risks", a.risks],
              ].map(([title, list]) => (
                <div key={String(title)}>
                  <h3 className="text-[12px] font-bold mb-3">{String(title)}</h3>
                  <ul className="space-y-2">
                    {Array.isArray(list) &&
                      list.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-[11px] text-muted-foreground leading-5"
                        >
                          <span className="size-1 rounded-full bg-muted-foreground mt-2 shrink-0" />
                          {item}
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
              <div className="border-t border-border pt-5 flex flex-wrap justify-between gap-2 items-center">
                <Status tone="warning">Legal review pending</Status>
                <Button
                  size="sm"
                  variant={selected === a.name ? "default" : "outline"}
                  aria-pressed={selected === a.name}
                  onClick={() => setSelected(a.name)}
                >
                  {selected === a.name ? <Check /> : <Eye />}
                  {selected === a.name ? "Selected for review" : "Select for review"}
                </Button>
              </div>
            </div>
          </section>
        ))}
      </div>
      {selected && (
        <div
          role="status"
          className="mt-6 panel p-5 flex flex-wrap gap-3 justify-between items-center"
        >
          <div>
            <h3 className="text-[12px] font-bold">{selected}</h3>
            <p className="text-[11px] text-muted-foreground mt-1">
              Selected for this review session. No compliance determination has been made.
            </p>
          </div>
          <Button asChild>
            <Link to="/reports">
              Open assessment report <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
    </>
  );
}
export function LegalIntelligence() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<(typeof frameworks)[number] | null>(null);
  return (
    <>
      <PageHeading
        title="Legal Intelligence"
        description="Understand the scope of supported frameworks before making an applicability decision."
      />
      <EvidenceBanner />
      <div className="relative mb-6 max-w-lg">
        <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
        <input
          className="search-input pl-10"
          aria-label="Search frameworks"
          placeholder="Search frameworks or jurisdictions…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {frameworks
          .filter((f) => `${f.name} ${f.region}`.toLowerCase().includes(query.toLowerCase()))
          .map((f) => (
            <section className="panel p-6" key={f.name}>
              <div className="flex justify-between">
                <span className="framework-icon">{f.code}</span>
                <Status tone="warning">Unverified source</Status>
              </div>
              <h2 className="font-bold text-[17px] mt-5">{f.name}</h2>
              <p className="text-[11px] text-muted-foreground mt-1">{f.region}</p>
              <p className="text-[12px] text-muted-foreground leading-7 mt-5 min-h-[84px]">
                {f.scope}
              </p>
              <Button variant="outline" size="sm" onClick={() => setSelected(f)}>
                Review applicability <ArrowUpRight />
              </Button>
            </section>
          ))}
      </div>
      {!frameworks.some((f) =>
        `${f.name} ${f.region}`.toLowerCase().includes(query.toLowerCase()),
      ) && <div className="empty-state">No matching frameworks.</div>}
      <Dialog
        open={!!selected}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{selected?.name} applicability</DialogTitle>
          <DialogDescription>{selected?.region}</DialogDescription>
          <p className="text-sm leading-7">{selected?.scope}</p>
          <p className="text-sm text-muted-foreground leading-7">
            No verified legal provision is connected. Obtain the current authoritative text and have
            legal counsel assess the feature’s territorial, entity, and processing scope.
          </p>
          <Button asChild>
            <Link to="/analyzer">
              Assess a feature <ArrowRight />
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function RightsGuardian() {
  const { active, rightsStatus, setRightsStatus } = useAnalyses();
  if (!active) return <EmptyAnalysis />;
  return (
    <>
      <PageHeading
        title="Rights Guardian"
        description={`Mandatory rights remain intact · ${active.feature.name}`}
      />
      <EvidenceBanner />
      <div className="panel">
        <div className="panel-heading">
          <h2>Rights validation checklist</h2>
          <Status>Implementation review</Status>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Right / safeguard</th>
                <th>Implementation question</th>
                <th>Status</th>
                <th>Review action</th>
              </tr>
            </thead>
            <tbody>
              {rights.map((r, i) => (
                <tr key={r}>
                  <td className="font-semibold">{r}</td>
                  <td className="text-muted-foreground leading-5">
                    {
                      [
                        "Can individuals obtain their personal information?",
                        "Can inaccurate information be corrected?",
                        "Is there an assessed erasure workflow and documented exceptions?",
                        "Can consent be withdrawn without weakening statutory rights?",
                        "Are safeguards implemented and independently assessed?",
                        "Are applicable notification triggers and deadlines verified?",
                        "Are retention schedules justified and deletion controls implemented?",
                      ][i]
                    }
                  </td>
                  <td>
                    <Status tone={rightsStatus[r] === "Needs Review" ? "warning" : "neutral"}>
                      {rightsStatus[r] ?? "Not Verified"}
                    </Status>
                  </td>
                  <td>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={rightsStatus[r] === "Needs Review"}
                      onClick={() => setRightsStatus(r, "Needs Review")}
                    >
                      Request review
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="detail-grid mt-6">
        <DetailBlock title="Protected means evidenced">
          <p>
            A Protected status requires verified implementation and an applicable legal assessment.
            No rights are labeled Protected in this evidence-free demo.
          </p>
        </DetailBlock>
        <DetailBlock title="No rights trade-offs">
          <p>
            Architecture changes must not silently weaken mandatory rights. Exceptions and
            constraints require explicit, verified legal review.
          </p>
        </DetailBlock>
      </div>
    </>
  );
}
export function EvidenceVault() {
  const { analyses } = useAnalyses();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [selected, setSelected] = useState<Conflict | null>(null);
  const claims = analyses.flatMap((a) =>
    a.conflicts.map((c) => ({ ...c, featureName: a.feature.name })),
  );
  const filtered = claims.filter(
    (c) =>
      `${c.regulation} ${c.obligation} ${c.featureName}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (status === "All statuses" || c.evidence === status),
  );
  function exportCSV() {
    const csv = [
      [
        "Framework",
        "Legal claim",
        "Provision",
        "Source URL",
        "Effective date",
        "Verification status",
      ],
      ...filtered.map((c) => [c.regulation, c.obligation, "Not verified", "", "", "Unverified"]),
    ]
      .map((row) => row.map((v) => `"${v.replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "jurisync-illustrative-evidence.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <>
      <PageHeading
        title="Evidence Vault"
        description="A traceable foundation for every legal claim. No fabricated sources or citations."
      >
        <Button variant="outline" onClick={exportCSV} disabled={filtered.length === 0}>
          <Download />
          Export CSV
        </Button>
      </PageHeading>
      <EvidenceBanner />
      <div className="panel">
        <div className="p-5 flex gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
            <input
              className="search-input pl-10"
              aria-label="Search evidence"
              placeholder="Search legal claims, frameworks…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="filter-select sm:w-44"
            aria-label="Filter evidence status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {["All statuses", "Verified", "Unverified", "Needs Review", "Rejected"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="table-scroll">
          <table className="data-table min-w-[850px]">
            <thead>
              <tr>
                {[
                  "Legal claim",
                  "Provision",
                  "Framework",
                  "Source URL",
                  "Effective date",
                  "Verification status",
                  "",
                ].map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td className="max-w-[240px] leading-5">
                    <span className="font-semibold">{c.obligation}</span>
                    <p className="text-[9px] text-muted-foreground mt-1">{c.featureName}</p>
                  </td>
                  <td>Not verified</td>
                  <td>{c.regulation}</td>
                  <td className="text-muted-foreground">Not connected</td>
                  <td className="text-muted-foreground">Not verified</td>
                  <td>
                    <Status tone="warning">Unverified</Status>
                  </td>
                  <td>
                    <Button
                      variant="ghost"
                      size="icon"
                      title="View evidence details"
                      aria-label={`View evidence ${c.id}`}
                      onClick={() => setSelected(c)}
                    >
                      <Eye />
                    </Button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center text-muted-foreground py-12">
                    {claims.length === 0
                      ? "No evidence records yet. Create a feature assessment to begin."
                      : "No evidence matches your search."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Dialog
        open={!!selected}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      >
        <DialogContent>
          <DialogTitle>Evidence record · {selected?.regulation}</DialogTitle>
          <DialogDescription>Unverified illustrative claim</DialogDescription>
          <p className="text-sm leading-7">{selected?.obligation}</p>
          <Status tone="warning">Unverified</Status>
          <p className="text-sm text-muted-foreground leading-7">
            No official citation, source URL, or effective date is available. Verification requires
            an authoritative source, current legal status, and a documented reviewer assessment.
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
