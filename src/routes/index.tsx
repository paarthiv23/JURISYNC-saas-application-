import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/jurisync/dashboard";
import { pageHead } from "@/lib/jurisync";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Dashboard",
      "Your JuriSync regulatory command center: feature assessments, evidence gaps, and architecture decisions.",
    ),
  component: Dashboard,
});
