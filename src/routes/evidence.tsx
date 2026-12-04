import { createFileRoute } from "@tanstack/react-router";
import { EvidenceVault } from "@/components/jurisync/review";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/evidence")({
  head: () =>
    pageHead(
      "Evidence Vault",
      "Search and inspect legal evidence records with explicit verification status.",
    ),
  component: EvidenceVault,
});
