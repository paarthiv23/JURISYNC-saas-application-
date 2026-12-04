import { describe, expect, it } from "vitest";
import {
  assessFeature,
  demoFeature,
  blankFeature,
  validateFeature,
  evidenceWarning,
  rights,
  architectures,
  architecturesFor,
} from "@/lib/jurisync";
describe("JuriSync legal safeguards", () => {
  it("does not establish a conflict from Indian storage and US support or audit access", () => {
    const a = assessFeature(demoFeature);
    expect(a.jurisdictions).toEqual(["India", "United States"]);
    expect(a.conflicts.every((c) => c.classification === "Insufficient Evidence")).toBe(true);
    expect(a.conflicts.filter((c) => c.classification === "Direct Conflict")).toHaveLength(0);
  });
  it("does not invent legal provisions or evidence", () => {
    const a = assessFeature(demoFeature);
    expect(a.conflicts.length).toBe(2);
    for (const c of a.conflicts) {
      expect(c.provision).toBe("Not verified");
      expect(c.evidence).toBe("Unverified");
    }
    expect(evidenceWarning).toBe(
      "INSUFFICIENT VERIFIED LEGAL EVIDENCE — Legal verification required.",
    );
  });
  it("treats HIPAA as a candidate with entity-status uncertainty, not as established law for all health data", () => {
    const a = assessFeature(demoFeature);
    expect(a.frameworks).toEqual(["India DPDP Act", "HIPAA"]);
    expect(a.missing).toContain("Covered entity or business associate status");
  });
  it("considers every requested supported framework from relevant inputs", () => {
    expect(
      assessFeature({
        ...demoFeature,
        collection: "European Union",
        storage: "Canada",
        access: "California",
      }).frameworks,
    ).toEqual(["GDPR", "CCPA/CPRA", "PIPEDA"]);
  });
  it("keeps all seven requested statutory rights in the assessment", () => {
    expect(rights).toEqual([
      "Access",
      "Correction",
      "Erasure",
      "Consent withdrawal",
      "Security",
      "Breach notification",
      "Retention limitations",
    ]);
  });
  it("offers the two requested architecture alternatives with residual risks", () => {
    expect(architectures.map((a) => a.name)).toEqual([
      "Regional Data Architecture",
      "Restricted Remote Access Architecture",
    ]);
    expect(architectures.every((a) => a.risks.length > 0 && a.limitations.length > 0)).toBe(true);
  });
  it("flags omitted controls and retention as missing information", () => {
    const a = assessFeature({ ...demoFeature, retention: "", controls: "" });
    expect(a.missing).toContain("Retention schedule and deletion process");
    expect(a.missing).toContain("Security controls and implementation evidence");
  });
  it("accepts complete user input for a structured analysis", () => {
    const feature = {
      ...demoFeature,
      name: "My support tool",
      description: "A user-entered healthcare feature",
    };
    expect(validateFeature(feature)).toBeNull();
    const analysis = assessFeature(feature, "custom");
    expect(analysis.feature).toEqual(feature);
    expect(analysis.frameworks).toEqual(["India DPDP Act", "HIPAA"]);
    expect(analysis.missing.length).toBeGreaterThan(0);
    expect(analysis.nextSteps).toHaveLength(4);
  });
  it.each(["name", "description", "purpose", "dataTypes", "subjects"] as const)(
    "rejects whitespace-only %s input",
    (key) => expect(validateFeature({ ...demoFeature, [key]: "   " })).not.toBeNull(),
  );
  it("rejects an empty feature", () => {
    expect(validateFeature(blankFeature)).not.toBeNull();
  });
  it("uses the selected storage and access countries in both architecture alternatives", () => {
    const options = architecturesFor({
      ...demoFeature,
      storage: "Canada",
      access: "European Union",
    });
    expect(options).toHaveLength(2);
    for (const option of options) {
      expect(option.nodes[0]).toBe("Canada data storage");
      expect(option.nodes[2]).toContain("European Union");
      expect(option.nodes.join(" ")).not.toContain("Indian");
    }
  });
});
