import { createFileRoute } from "@tanstack/react-router";
import { Settings } from "@/components/jurisync/other-pages";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/settings")({
  head: () =>
    pageHead("Workspace settings", "Manage your JuriSync demo workspace and session data."),
  component: Settings,
});
