import { createFileRoute } from "@tanstack/react-router";
import { LegalIntelligence } from "@/components/jurisync/review";
import { pageHead } from "@/lib/jurisync";
export const Route = createFileRoute("/intelligence")({
  head: () =>
    pageHead(
      "Legal Intelligence",
      "Review the scope of GDPR, HIPAA, India DPDP Act, CCPA/CPRA, and PIPEDA.",
    ),
  component: LegalIntelligence,
});
