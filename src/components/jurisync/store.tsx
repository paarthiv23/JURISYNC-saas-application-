import { createContext, useContext, useState, type ReactNode } from "react";
import { assessFeature, demoAnalyses, demoFeature, type Analysis } from "@/lib/jurisync";
type Store = {
  analyses: Analysis[];
  active: Analysis | null;
  add: (analysis: Analysis) => void;
  loadDemo: () => void;
  select: (id: string) => void;
  reset: () => void;
  workspaceName: string;
  setWorkspaceName: (name: string) => void;
  rightsStatus: Record<string, string>;
  setRightsStatus: (name: string, status: string) => void;
  selectedArchitecture: string | null;
  setSelectedArchitecture: (name: string) => void;
};
const Context = createContext<Store | null>(null);
export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [analyses, setAnalyses] = useState(demoAnalyses);
  const [active, setActive] = useState<Analysis | null>(demoAnalyses[0] ?? null);
  const [workspaceName, setWorkspaceName] = useState("My workspace");
  const [reviews, setReviews] = useState<Record<string, Record<string, string>>>({});
  const [selections, setSelections] = useState<Record<string, string>>({});
  const add = (analysis: Analysis) => {
    setAnalyses((prev) => [analysis, ...prev]);
    setActive(analysis);
  };
  const select = (id: string) => {
    const found = analyses.find((a) => a.id === id);
    if (found) {
      setActive(found);
    }
  };
  const reset = () => {
    setAnalyses([]);
    setActive(null);
    setReviews({});
    setSelections({});
  };
  return (
    <Context.Provider
      value={{
        analyses,
        active,
        add,
        loadDemo: () => add(assessFeature({ ...demoFeature }, `demo-${crypto.randomUUID()}`, true)),
        select,
        reset,
        workspaceName,
        setWorkspaceName,
        rightsStatus: active ? (reviews[active.id] ?? {}) : {},
        setRightsStatus: (name, status) => {
          if (!active) return;
          setReviews((prev) => ({
            ...prev,
            [active.id]: { ...prev[active.id], [name]: status },
          }));
        },
        selectedArchitecture: active ? (selections[active.id] ?? null) : null,
        setSelectedArchitecture: (name) => {
          if (!active) return;
          setSelections((prev) => ({ ...prev, [active.id]: name }));
        },
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useAnalyses() {
  const value = useContext(Context);
  if (!value) throw new Error("Analysis provider is missing");
  return value;
}
