import { createFileRoute } from "@tanstack/react-router";
import { Reports } from "@/components/jurisync/other-pages";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/reports")({
  head: () =>
    pageHead("Assessment reports", "Print and export evidence-aware feature assessment reports."),
  component: Reports,
});
