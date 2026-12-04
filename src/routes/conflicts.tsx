import { createFileRoute } from "@tanstack/react-router";
import { ConflictMatrix } from "@/components/jurisync/review";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/conflicts")({
  head: () =>
    pageHead(
      "Conflict Matrix",
      "Compare regulatory obligations and review potential conflicts without assuming legal contradictions.",
    ),
  component: ConflictMatrix,
});
