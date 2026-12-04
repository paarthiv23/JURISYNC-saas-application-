import { createFileRoute } from "@tanstack/react-router";
import { Analyzer } from "@/components/jurisync/analyzer";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/analyzer")({
  validateSearch: (search: Record<string, unknown>): { demo?: boolean } =>
    search["demo"] === true || search["demo"] === "true" ? { demo: true } : {},
  head: () =>
    pageHead(
      "Feature Analyzer",
      "Describe your feature and map data flows to illustrative regulatory questions.",
    ),
  component: AnalyzerPage,
});
function AnalyzerPage() {
  const { demo } = Route.useSearch();
  return <Analyzer key={String(demo)} demo={demo === true} />;
}
