import { createFileRoute } from "@tanstack/react-router";
import { Results } from "@/components/jurisync/analyzer";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/results")({
  head: () =>
    pageHead(
      "Analysis results",
      "Structured illustrative feature assessments with explicit legal evidence gaps.",
    ),
  component: Results,
});
