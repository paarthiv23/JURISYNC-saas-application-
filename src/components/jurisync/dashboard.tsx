import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CircleHelp,
  Clock3,
  FileSearch,
  FlaskConical,
  GitCompareArrows,
  Globe2,
  MoreHorizontal,
  Network,
  Plus,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  FolderLock,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Button } from "@/components/ui/button";
import { frameworks } from "@/lib/jurisync";
import { PageHeading, Status } from "./shared";
import { useAnalyses } from "./store";
export function Dashboard() {
  const { analyses, select, loadDemo } = useAnalyses();
  const evidence = analyses.reduce((n, a) => n + a.conflicts.length, 0);
  const metrics = [
    {
      label: "Total analyses",
      value: analyses.length,
      icon: FileSearch,
      note: "Session + labeled demo records",
      tone: "blue",
    },
    {
      label: "Applicable provisions",
      value: "—",
      icon: BookOpen,
      note: "Legal verification pending",
      tone: "violet",
    },
    {
      label: "Potential conflicts",
      value: "—",
      icon: GitCompareArrows,
      note: "No verified conflicts established",
      tone: "warning",
    },
    {
      label: "Unverified evidence",
      value: evidence,
      icon: FolderLock,
      note: "Claims awaiting verification",
      tone: "warning",
    },
    {
      label: "Pending reviews",
      value: analyses.length,
      icon: Clock3,
      note: "Requires legal review",
      tone: "violet",
    },
  ];
  return (
    <>
      <PageHeading
        title="Your regulatory command center"
        description="A clear view of your features, obligations, and the decisions ahead."
      >
        <Button asChild>
          <Link to="/analyzer">
            <Plus />
            New analysis
          </Link>
        </Button>
      </PageHeading>
      <div className="flex items-center gap-2 text-[10px] text-muted-foreground mb-5">
        <span className="size-1.5 rounded-full bg-warning" />
        <span>Illustrative workspace</span>
        <span className="mx-1">·</span>
        <span>No verified legal sources connected</span>
      </div>
      <div className="metric-grid">
        {metrics.map((m) => (
          <div className="panel metric" key={m.label}>
            <div className="metric-top">
              <span>{m.label}</span>
              <span
                className={`metric-icon ${m.tone === "violet" ? "bg-violet-soft text-violet" : m.tone === "warning" ? "bg-warning-soft text-warning" : ""}`}
              >
                <m.icon size={15} />
              </span>
            </div>
            <div className="metric-value">{m.value}</div>
            <div className="metric-note">
              {m.value === "—" ? (
                <CircleHelp size={10} />
              ) : (
                <span className="size-1 rounded-full bg-muted-foreground" />
              )}
              {m.note}
            </div>
          </div>
        ))}
      </div>
      <section className="analysis-prompt">
        <div>
          <div className="flex items-center gap-2 text-primary text-[10px] font-semibold">
            <Sparkles size={13} /> FROM FEATURE TO FORESIGHT
          </div>
          <h2>Build with clarity. Resolve with confidence.</h2>
          <p>
            Map a product feature to relevant jurisdictions, explore potential conflicts, and
            evaluate architecture alternatives.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="sm">
              <Link to="/analyzer">
                Analyze a feature <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/results" onClick={loadDemo}>
                <FlaskConical />
                Try demo scenario
              </Link>
            </Button>
          </div>
        </div>
        <FlowIllustration />
      </section>
      <div className="dashboard-grid">
        <div className="space-y-6">
          <section className="panel">
            <div className="panel-heading">
              <h2>
                Recent analyses{" "}
                <span className="ml-2 text-[10px] font-normal text-muted-foreground">
                  {analyses.length} features
                </span>
              </h2>
              <Button asChild variant="ghost" size="sm" className="text-primary text-[10px]">
                <Link to="/reports">
                  View all <ArrowUpRight />
                </Link>
              </Button>
            </div>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>FEATURE NAME</th>
                    <th>FRAMEWORKS</th>
                    <th>STATUS</th>
                    <th aria-label="Actions" />
                  </tr>
                </thead>
                <tbody>
                  {analyses.slice(0, 4).map((a) => (
                    <tr key={a.id}>
                      <td>
                        <Link
                          to="/results"
                          onClick={() => select(a.id)}
                          className="feature-name hover:text-primary"
                        >
                          {a.feature.name}
                        </Link>
                        <span className="text-[9px] text-muted-foreground">
                          {a.feature.industry} <span className="mx-1">·</span>{" "}
                          {a.demo ? "Demo data" : "This session"}
                        </span>
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-1">
                          {a.frameworks.map((f) => (
                            <Status key={f} tone="blue">
                              {f === "India DPDP Act" ? "DPDP" : f}
                            </Status>
                          ))}
                        </div>
                      </td>
                      <td>
                        <Status tone="warning">Needs review</Status>
                      </td>
                      <td>
                        <Button
                          asChild
                          size="icon"
                          variant="ghost"
                          title={`View ${a.feature.name}`}
                        >
                          <Link to="/results" onClick={() => select(a.id)}>
                            <ArrowUpRight className="text-muted-foreground" />
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {analyses.length === 0 && (
                    <tr>
                      <td colSpan={4} className="text-center text-muted-foreground">
                        No analyses yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="flex items-center gap-2 border-t border-border px-5 py-3 text-[9px] text-muted-foreground">
              <CircleHelp size={12} />
              Demo results are illustrative, not legal determinations.
            </div>
          </section>
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[14px] font-bold">Move your analysis forward</h2>
              <span className="text-[10px] text-muted-foreground">Your next steps</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  title: "Explore conflicts",
                  description: "Review obligations side by side.",
                  icon: GitCompareArrows,
                  path: "/conflicts" as const,
                  tone: "blue",
                },
                {
                  title: "Evaluate architecture",
                  description: "Turn risks into design decisions.",
                  icon: Network,
                  path: "/architecture" as const,
                  tone: "violet",
                },
                {
                  title: "Review your evidence",
                  description: "Build a traceable legal foundation.",
                  icon: ShieldCheck,
                  path: "/evidence" as const,
                  tone: "success",
                },
              ].map((x) => (
                <Link
                  to={x.path}
                  key={x.title}
                  className="panel p-4 group hover:border-primary/40 transition-colors"
                >
                  <span className={`status ${x.tone} mb-3 p-2`}>
                    <x.icon size={17} />
                  </span>
                  <div className="flex justify-between items-center">
                    <h3 className="text-[11px] font-bold">{x.title}</h3>
                    <ArrowUpRight
                      size={13}
                      className="text-muted-foreground group-hover:text-primary"
                    />
                  </div>
                  <p className="text-[9px] leading-5 mt-1 text-muted-foreground">{x.description}</p>
                </Link>
              ))}
            </div>
          </section>
          <div className="flex gap-2 items-start text-[10px] text-muted-foreground pt-1">
            <ShieldCheck size={14} className="shrink-0" />
            <p>
              Built for decision support, not legal advice. Every assessment requires qualified
              legal review.
            </p>
          </div>
        </div>
        <div className="space-y-6">
          <section className="panel">
            <div className="panel-heading">
              <h2>Regulatory overview</h2>
              <Globe2 className="size-4 text-muted-foreground" />
            </div>
            <p className="text-[10px] text-muted-foreground px-6 mb-3">
              Supported frameworks · applicability requires review
            </p>
            <div className="px-6 pb-2">
              {frameworks.map((f) => (
                <Link
                  to="/intelligence"
                  key={f.name}
                  className="flex gap-3 items-center py-3 border-b border-border last:border-0"
                >
                  <span
                    className={`framework-icon ${f.code === "US" ? "bg-violet-soft text-violet" : f.code === "IN" ? "bg-success-soft text-success" : ""}`}
                  >
                    {f.code}
                  </span>
                  <div>
                    <h3 className="text-[11px] font-bold">{f.name}</h3>
                    <p className="text-[9px] text-muted-foreground mt-1">{f.region}</p>
                  </div>
                  <span className="size-1.5 rounded-full bg-warning ml-auto" />
                  <ArrowUpRight className="size-3 text-muted-foreground" />
                </Link>
              ))}
            </div>
            <div className="border-t border-border px-6 py-3 flex gap-2 items-center text-[9px] text-muted-foreground">
              <Clock3 size={11} />
              Current legal text requires verification
            </div>
          </section>
          <section className="panel">
            <div className="panel-heading">
              <h2>Evidence health</h2>
              <Button asChild variant="ghost" size="icon" title="View evidence">
                <Link to="/evidence">
                  <MoreHorizontal />
                </Link>
              </Button>
            </div>
            <div className="flex items-center px-5 pb-4 gap-5">
              <div className="relative w-[115px] h-[115px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[{ name: "Unverified", value: evidence || 1 }]}
                      dataKey="value"
                      innerRadius={43}
                      outerRadius={53}
                      stroke="none"
                      startAngle={90}
                      endAngle={-270}
                      isAnimationActive={false}
                    >
                      <Cell fill="var(--warning)" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[23px] font-bold">{evidence}</span>
                  <span className="text-[8px] text-muted-foreground">unverified claims</span>
                </div>
              </div>
              <div className="space-y-3 text-[10px] flex-1">
                <div className="flex gap-2 items-center">
                  <span className="size-1.5 rounded-full bg-success" />
                  Verified<span className="ml-auto font-semibold">0</span>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="size-1.5 rounded-full bg-warning" />
                  Unverified<span className="ml-auto font-semibold">{evidence}</span>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="size-1.5 rounded-full bg-violet" />
                  Needs review<span className="ml-auto font-semibold">0</span>
                </div>
              </div>
            </div>
            <div className="bg-warning-soft px-5 py-3 text-[9px] text-warning flex gap-2">
              <TriangleAlert size={12} />
              Legal verification required for all demo claims.
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
function FlowIllustration() {
  return (
    <svg
      className="prompt-art w-[260px] h-[165px] shrink-0"
      viewBox="0 0 260 165"
      fill="none"
      aria-label="Feature assessment connected to legal evidence and architecture"
    >
      <path
        d="M0 40H260M0 80H260M0 120H260M40 0V165M80 0V165M120 0V165M160 0V165M200 0V165M240 0V165"
        stroke="var(--primary)"
        strokeOpacity=".05"
      />
      <path
        d="M76 82H134V35H188M134 82H213M134 82V132H185"
        stroke="var(--primary)"
        strokeOpacity=".35"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <rect
        x="20"
        y="55"
        width="58"
        height="58"
        rx="10"
        fill="var(--card)"
        stroke="var(--border)"
      />
      <foreignObject x="35" y="68" width="30" height="30">
        <FileSearch size={28} className="text-primary" />
      </foreignObject>
      <rect
        x="177"
        y="14"
        width="44"
        height="44"
        rx="8"
        fill="var(--card)"
        stroke="var(--border)"
      />
      <foreignObject x="188" y="25" width="23" height="23">
        <BookOpen size={22} className="text-violet" />
      </foreignObject>
      <rect
        x="201"
        y="60"
        width="44"
        height="44"
        rx="8"
        fill="var(--card)"
        stroke="var(--border)"
      />
      <foreignObject x="212" y="71" width="23" height="23">
        <ShieldCheck size={22} className="text-success" />
      </foreignObject>
      <rect
        x="174"
        y="111"
        width="44"
        height="44"
        rx="8"
        fill="var(--card)"
        stroke="var(--border)"
      />
      <foreignObject x="185" y="122" width="23" height="23">
        <Network size={22} className="text-primary" />
      </foreignObject>
      <circle cx="134" cy="82" r="6" fill="var(--primary)" />
      <circle cx="134" cy="82" r="12" stroke="var(--primary)" strokeOpacity=".15" strokeWidth="5" />
    </svg>
  );
}
