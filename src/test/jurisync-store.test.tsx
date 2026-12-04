import { render, act, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AnalysisProvider, useAnalyses } from "@/components/jurisync/store";

afterEach(cleanup);
function mountStore() {
  const ref: { current: ReturnType<typeof useAnalyses> | null } = { current: null };
  function Probe() {
    ref.current = useAnalyses();
    return null;
  }
  render(
    <AnalysisProvider>
      <Probe />
    </AnalysisProvider>,
  );
  return () => {
    if (!ref.current) throw new Error("Store did not mount");
    return ref.current;
  };
}
describe("Assessment session reliability", () => {
  it("opens a complete India–USA healthcare demo with one action", () => {
    const store = mountStore();
    act(() => store().loadDemo());
    expect(store().active?.demo).toBe(true);
    expect(store().active?.feature.storage).toBe("India");
    expect(store().active?.feature.access).toBe("United States");
    expect(store().active?.frameworks).toEqual(["India DPDP Act", "HIPAA"]);
    expect(store().analyses[0]?.id).toBe(store().active?.id);
  });
  it("retains rights review decisions per analysis when switching reports", () => {
    const store = mountStore();
    act(() => store().setRightsStatus("Access", "Needs Review"));
    act(() => store().select("demo-2"));
    expect(store().rightsStatus["Access"]).toBeUndefined();
    act(() => store().select("demo-1"));
    expect(store().rightsStatus["Access"]).toBe("Needs Review");
  });
  it("retains architecture selections per analysis", () => {
    const store = mountStore();
    act(() => store().setSelectedArchitecture("Restricted Remote Access Architecture"));
    act(() => store().select("demo-2"));
    expect(store().selectedArchitecture).toBeNull();
    act(() => store().select("demo-1"));
    expect(store().selectedArchitecture).toBe("Restricted Remote Access Architecture");
  });
  it("clears analyses and all review decisions together", () => {
    const store = mountStore();
    act(() => store().setRightsStatus("Access", "Needs Review"));
    act(() => store().setSelectedArchitecture("Regional Data Architecture"));
    act(() => store().reset());
    expect(store().analyses).toEqual([]);
    expect(store().active).toBeNull();
    expect(store().rightsStatus).toEqual({});
    expect(store().selectedArchitecture).toBeNull();
    act(() => store().loadDemo());
    expect(store().rightsStatus).toEqual({});
    expect(store().selectedArchitecture).toBeNull();
  });
});
