import { createFileRoute } from "@tanstack/react-router";
import { Welcome } from "@/components/jurisync/other-pages";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/welcome")({
  head: () =>
    pageHead(
      "JuriSync — Where Law Meets Engineering",
      "Resolve regulatory conflicts before they become business risks with evidence-first decision support.",
    ),
  component: Welcome,
});
