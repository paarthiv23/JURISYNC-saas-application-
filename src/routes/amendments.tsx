import { createFileRoute } from "@tanstack/react-router";
import { AmendmentSimulator } from "@/components/jurisync/other-pages";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/amendments")({
  head: () =>
    pageHead(
      "Amendment Simulator",
      "Compare hypothetical policy amendments and simulated impacts.",
    ),
  component: AmendmentSimulator,
});
