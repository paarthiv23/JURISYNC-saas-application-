export const evidenceWarning =
  "INSUFFICIENT VERIFIED LEGAL EVIDENCE — Legal verification required.";
export const frameworks = [
  {
    name: "GDPR",
    region: "European Union",
    code: "EU",
    scope: "EU establishment, targeting, or monitoring must be assessed.",
  },
  {
    name: "HIPAA",
    region: "United States",
    code: "US",
    scope: "Covered entity or business associate status must be established.",
  },
  {
    name: "India DPDP Act",
    region: "India",
    code: "IN",
    scope: "Scope, commencement, current rules, and applicable exemptions require verification.",
  },
  {
    name: "CCPA/CPRA",
    region: "California, US",
    code: "CA",
    scope: "California nexus and statutory business thresholds require assessment.",
  },
  {
    name: "PIPEDA",
    region: "Canada",
    code: "CAN",
    scope: "Canadian commercial activity and applicable provincial laws require assessment.",
  },
];
export type Feature = {
  name: string;
  description: string;
  industry: string;
  dataTypes: string;
  sensitive: boolean;
  subjects: string;
  purpose: string;
  collection: string;
  storage: string;
  access: string;
  transfers: boolean;
  thirdParty: boolean;
  retention: string;
  controls: string;
};
export const blankFeature: Feature = {
  name: "",
  description: "",
  industry: "Healthcare",
  dataTypes: "",
  sensitive: false,
  subjects: "",
  purpose: "",
  collection: "India",
  storage: "India",
  access: "India",
  transfers: false,
  thirdParty: false,
  retention: "",
  controls: "",
};
export const demoFeature: Feature = {
  name: "Cross-border healthcare support",
  description:
    "A healthcare company stores Indian users' health information in India but allows US-based support staff and foreign auditors to access relevant records.",
  industry: "Healthcare",
  dataTypes: "Health records, contact details",
  sensitive: true,
  subjects: "Indian patients",
  purpose: "Customer support and independent audits",
  collection: "India",
  storage: "India",
  access: "United States",
  transfers: true,
  thirdParty: true,
  retention: "24 months",
  controls: "Role-based access, encryption at rest and in transit, access logging",
};
export type Classification =
  | "Direct Conflict"
  | "Conditional Conflict"
  | "Apparent Conflict"
  | "No Conflict Established"
  | "Insufficient Evidence";
export const classifications: Classification[] = [
  "Direct Conflict",
  "Conditional Conflict",
  "Apparent Conflict",
  "No Conflict Established",
  "Insufficient Evidence",
];
export type Conflict = {
  id: string;
  regulation: string;
  provision: string;
  obligation: string;
  potential: string;
  classification: Classification;
  evidence: string;
  action: string;
};
export type Analysis = {
  id: string;
  feature: Feature;
  jurisdictions: string[];
  frameworks: string[];
  conflicts: Conflict[];
  missing: string[];
  nextSteps: string[];
  risk: string;
  created: string;
  demo: boolean;
};
export function validateFeature(feature: Feature): string | null {
  const required: [keyof Feature, string][] = [
    ["name", "feature name"],
    ["description", "feature description"],
    ["purpose", "processing purpose"],
    ["dataTypes", "data types"],
    ["subjects", "data subjects"],
  ];
  const missing = required.filter(([key]) => !String(feature[key]).trim());
  return missing.length ? `Enter ${missing.map(([, label]) => label).join(", ")}.` : null;
}
export function assessFeature(feature: Feature, id = "analysis", demo = false): Analysis {
  const locations = [feature.collection, feature.storage, feature.access];
  const jurisdictions = [...new Set(locations.filter(Boolean))];
  const candidates: string[] = [];
  if (locations.includes("India")) candidates.push("India DPDP Act");
  if (locations.includes("European Union")) candidates.push("GDPR");
  if (locations.includes("United States") && feature.industry === "Healthcare")
    candidates.push("HIPAA");
  if (locations.includes("California")) candidates.push("CCPA/CPRA");
  if (locations.includes("Canada")) candidates.push("PIPEDA");
  const missing = ["Verified legal texts, effective dates, and applicability assessment"];
  if (candidates.includes("HIPAA")) missing.push("Covered entity or business associate status");
  if (candidates.includes("GDPR")) missing.push("EU establishment, targeting, or monitoring nexus");
  if (candidates.includes("CCPA/CPRA"))
    missing.push("California business thresholds and consumer nexus");
  if (feature.transfers || feature.access !== feature.storage)
    missing.push("Remote access mechanism, recipient safeguards, and contractual terms");
  if (feature.thirdParty) missing.push("Third-party role, authorization, and audit scope");
  if (!feature.retention.trim()) missing.push("Retention schedule and deletion process");
  if (!feature.controls.trim()) missing.push("Security controls and implementation evidence");
  const conflicts: Conflict[] = candidates.map((regulation, i) => ({
    id: `${id}-${i}`,
    regulation,
    provision: "Not verified",
    obligation:
      regulation === "HIPAA"
        ? "Determine entity status and health-information safeguards"
        : "Verify processing basis, access safeguards, and applicable scope",
    potential:
      feature.access !== feature.storage
        ? "Foreign access to locally stored data requires review; a legal conflict is not established."
        : "No conflict can be established without verified legal obligations.",
    classification: "Insufficient Evidence",
    evidence: "Unverified",
    action: "Obtain authoritative sources and jurisdiction-specific legal review.",
  }));
  return {
    id,
    feature,
    jurisdictions,
    frameworks: candidates,
    conflicts,
    missing,
    nextSteps: [
      "Verify current official legal sources and territorial applicability.",
      "Document data flows, recipient roles, and lawful processing basis.",
      "Assess minimized access, approval controls, and audit logging.",
      "Submit the proposed design to qualified legal counsel.",
    ],
    risk: "Needs Review",
    created: "This session",
    demo,
  };
}
export const demoAnalyses: Analysis[] = [
  assessFeature(demoFeature, "demo-1", true),
  assessFeature(
    {
      ...demoFeature,
      name: "Patient consent management",
      access: "India",
      transfers: false,
      thirdParty: false,
      purpose: "Record and manage patient consent",
    },
    "demo-2",
    true,
  ),
  assessFeature(
    {
      ...demoFeature,
      name: "Customer analytics platform",
      industry: "Technology",
      collection: "European Union",
      storage: "European Union",
      access: "European Union",
      dataTypes: "Usage events, identifiers",
      sensitive: false,
      purpose: "Product analytics",
    },
    "demo-3",
    true,
  ),
  assessFeature(
    {
      ...demoFeature,
      name: "Employee records portal",
      industry: "Human Resources",
      collection: "Canada",
      storage: "Canada",
      access: "Canada",
      dataTypes: "Employee records",
      sensitive: false,
      purpose: "HR administration",
    },
    "demo-4",
    true,
  ),
];
export const rights = [
  "Access",
  "Correction",
  "Erasure",
  "Consent withdrawal",
  "Security",
  "Breach notification",
  "Retention limitations",
];
export const architectures = [
  {
    name: "Regional Data Architecture",
    label: "Option A",
    summary: "Regional storage with controlled, accountable access.",
    nodes: ["Indian data storage", "Role-based gateway", "Controlled foreign access"],
    controls: [
      "Encryption at rest and in transit",
      "Role-based access with least privilege",
      "Access logging and monitoring",
      "Recipient agreements and access reviews",
    ],
    benefits: ["Centralized regional storage", "Supports scoped support and audit workflows"],
    limitations: [
      "Remote access may still raise transfer questions",
      "Requires effective recipient oversight",
    ],
    risks: ["Misconfigured access permissions", "Excessive disclosure or onward access"],
  },
  {
    name: "Restricted Remote Access Architecture",
    label: "Option B",
    summary: "Minimized information, explicit approval, and privileged access.",
    nodes: ["Regional data storage", "Masked access layer", "Approved support session"],
    controls: [
      "Masked or minimized support views",
      "Privileged access management",
      "Approval-based, time-limited access",
      "Comprehensive audit trails",
    ],
    benefits: ["Reduces exposure of sensitive records", "Improves access accountability"],
    limitations: [
      "Masking may limit support and audit use cases",
      "Operational overhead for approvals",
    ],
    risks: ["Re-identification from residual fields", "Emergency access and privilege abuse"],
  },
];
export function architecturesFor(feature: Feature) {
  return architectures.map((architecture, index) => ({
    ...architecture,
    nodes: [
      `${feature.storage} data storage`,
      index === 0 ? "Role-based gateway" : "Masked access layer",
      index === 0
        ? `Controlled access · ${feature.access}`
        : `Approved session · ${feature.access}`,
    ],
  }));
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | JuriSync` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | JuriSync` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
