import { describe, expect, it } from "vitest";
import { assessFeature, demoFeature, evidenceWarning, rights, architectures } from "@/lib/jurisync";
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
});
