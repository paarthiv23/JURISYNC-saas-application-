import { createFileRoute } from "@tanstack/react-router";
import { ArchitectureLab } from "@/components/jurisync/review";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/architecture")({
  head: () =>
    pageHead(
      "Architecture Lab",
      "Explore possible data architecture safeguards, benefits, limitations, and residual risks.",
    ),
  component: ArchitectureLab,
});
