import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  ScanLine,
  BookOpen,
  GitCompareArrows,
  Network,
  ShieldCheck,
  History,
  FolderLock,
  FileChartColumn,
  Settings2,
  PanelLeft,
  Search,
  Bell,
  ChevronDown,
  Sparkles,
  ArrowUpRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Brand, Status } from "./shared";
import { useAnalyses } from "./store";
export const navItems = [
  { name: "Dashboard", path: "/" as const, icon: LayoutDashboard },
  { name: "Feature Analyzer", path: "/analyzer" as const, icon: ScanLine },
  { name: "Legal Intelligence", path: "/intelligence" as const, icon: BookOpen },
  { name: "Conflict Matrix", path: "/conflicts" as const, icon: GitCompareArrows },
  { name: "Architecture Lab", path: "/architecture" as const, icon: Network },
  { name: "Rights Guardian", path: "/rights" as const, icon: ShieldCheck },
  { name: "Amendment Simulator", path: "/amendments" as const, icon: History },
  { name: "Evidence Vault", path: "/evidence" as const, icon: FolderLock },
  { name: "Reports", path: "/reports" as const, icon: FileChartColumn },
  { name: "Settings", path: "/settings" as const, icon: Settings2 },
];
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [notifications, setNotifications] = useState(false);
  const { workspaceName } = useAnalyses();
  if (pathname === "/welcome") return <>{children}</>;
  const page = navItems.find((n) => n.path === pathname)?.name ?? "Analysis Results";
  return (
    <div className="app-shell">
      {mobile && (
        <div className="fixed inset-0 z-20 bg-overlay sm:hidden" onClick={() => setMobile(false)} />
      )}
      <aside
        className={`app-sidebar ${collapsed ? "collapsed" : ""} ${mobile ? "mobile-open" : ""}`}
      >
        <Link to="/" className="px-6 pt-8 pb-1" aria-label="JuriSync dashboard">
          {collapsed ? (
            <span className="brand-mark">
              <ShieldCheck />
            </span>
          ) : (
            <Brand />
          )}
        </Link>
        {!collapsed && (
          <p className="text-[9px] px-6 mt-3 mb-7 text-sidebar-foreground">
            Where Law Meets Engineering.
          </p>
        )}
        <div
          className={`mx-4 mb-2 mt-3 border border-sidebar-border rounded-md p-3 ${collapsed ? "hidden" : ""}`}
        >
          <div className="flex items-center gap-2">
            <span className="size-6 rounded bg-sidebar-accent text-inverse grid place-items-center text-[10px] font-bold">
              JS
            </span>
            <span className="text-[11px] text-inverse truncate">{workspaceName}</span>
            <ChevronDown className="size-3 ml-auto" />
          </div>
          <span className="text-[9px] block mt-2">Hackathon workspace</span>
        </div>
        {!collapsed && <div className="sidebar-section">WORKSPACE</div>}
        <nav className={`sidebar-nav ${collapsed ? "mt-8" : ""}`} aria-label="Main navigation">
          {navItems.slice(0, 9).map((item) => (
            <Link
              key={item.path}
              to={item.path}
              title={collapsed ? item.name : undefined}
              className={`nav-link ${pathname === item.path ? "active" : ""}`}
              aria-current={pathname === item.path ? "page" : undefined}
              onClick={() => setMobile(false)}
            >
              <item.icon />
              {!collapsed && <span>{item.name}</span>}
              {!collapsed && item.name === "Feature Analyzer" && (
                <span className="ml-auto text-[8px] bg-primary/25 text-sidebar-accent-foreground px-1.5 py-0.5 rounded">
                  NEW
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-8 pb-5">
          {!collapsed && (
            <div className="mx-4 p-4 rounded-md border border-sidebar-border mb-5">
              <Sparkles className="size-4 text-primary mb-2" />
              <p className="text-[11px] font-semibold text-inverse">Built for informed decisions</p>
              <p className="text-[9px] mt-2 leading-5">Legal clarity. Technical confidence.</p>
              <Link to="/welcome" className="flex items-center gap-2 text-[10px] text-inverse mt-3">
                Explore JuriSync <ArrowUpRight className="size-3" />
              </Link>
            </div>
          )}
          <nav className="sidebar-nav">
            <Link
              to="/settings"
              className={`nav-link ${pathname === "/settings" ? "active" : ""}`}
              title="Settings"
              aria-current={pathname === "/settings" ? "page" : undefined}
              onClick={() => setMobile(false)}
            >
              <Settings2 />
              {!collapsed && "Settings"}
            </Link>
          </nav>
          {!collapsed && (
            <div className="border-t border-sidebar-border mx-5 mt-4 pt-4 flex gap-2 items-center">
              <span className="size-7 grid place-items-center rounded-full bg-sidebar-accent text-inverse text-[10px]">
                JD
              </span>
              <div>
                <p className="text-[10px] text-inverse">Demo workspace</p>
                <p className="text-[9px] mt-0.5">Session-only data</p>
              </div>
              <Button
                className="ml-auto text-sidebar-foreground sm:hidden"
                size="icon"
                variant="ghost"
                title="Close navigation"
                aria-label="Close navigation"
                onClick={() => setMobile(false)}
              >
                <X className="sm:hidden" />
              </Button>
            </div>
          )}
        </div>
      </aside>
      <div className={`app-main ${collapsed ? "collapsed" : ""}`}>
        <header className="topbar">
          <Button
            size="icon"
            variant="ghost"
            aria-label="Toggle navigation"
            title="Toggle navigation"
            onClick={() => {
              if (window.innerWidth < 640) {
                setCollapsed(false);
                setMobile((v) => !v);
              } else setCollapsed((v) => !v);
            }}
          >
            <PanelLeft className="text-muted-foreground" />
          </Button>
          <span className="text-[12px] font-semibold truncate min-w-0">{page}</span>
          <div className="ml-auto flex items-center gap-4">
            <Button
              variant="ghost"
              className="hidden lg:flex text-muted-foreground font-normal text-[11px]"
              onClick={() => {
                setQuery("");
                setSearch(true);
              }}
            >
              <Search />
              Search workspace
              <span className="border border-border rounded px-1.5 text-[9px] ml-10">⌕</span>
            </Button>
            <Status tone="warning">
              <span className="size-1.5 bg-warning rounded-full" />
              Demo mode
            </Status>
            <span className="h-6 border-l border-border hidden sm:block" />
            <Button
              variant="ghost"
              size="icon"
              title="Notifications"
              aria-label="Notifications"
              onClick={() => setNotifications(true)}
            >
              <Bell className="text-muted-foreground" />
            </Button>
            <Link
              to="/settings"
              title="Workspace settings"
              className="size-8 rounded-full bg-violet-soft text-violet grid place-items-center font-semibold text-[10px] hidden sm:grid"
            >
              JD
            </Link>
          </div>
        </header>
        <main className="workspace fade-in" key={pathname}>
          {children}
        </main>
      </div>
      <Dialog open={search} onOpenChange={setSearch}>
        <DialogContent>
          <DialogTitle>Search workspace</DialogTitle>
          <DialogDescription>Workspace destinations</DialogDescription>
          <input
            className="search-input"
            aria-label="Search destinations"
            placeholder="Search pages…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="space-y-1">
            {!navItems.some((n) => n.name.toLowerCase().includes(query.toLowerCase())) && (
              <p role="status" className="text-sm text-muted-foreground py-4">
                No matching destinations.
              </p>
            )}
            {navItems
              .filter((n) => n.name.toLowerCase().includes(query.toLowerCase()))
              .map((n) => (
                <Button asChild variant="ghost" className="w-full justify-start" key={n.path}>
                  <Link to={n.path} onClick={() => setSearch(false)}>
                    <n.icon />
                    {n.name}
                  </Link>
                </Button>
              ))}
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={notifications} onOpenChange={setNotifications}>
        <DialogContent>
          <DialogTitle>Workspace notifications</DialogTitle>
          <DialogDescription>Evidence review is pending</DialogDescription>
          <div className="evidence-banner mb-0">
            No verified legal sources are connected. All demo assessments need legal review.
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
