import { createFileRoute } from "@tanstack/react-router";
import { RightsGuardian } from "@/components/jurisync/review";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/rights")({
  head: () =>
    pageHead("Rights Guardian", "Review mandatory privacy rights and implementation evidence."),
  component: RightsGuardian,
});
