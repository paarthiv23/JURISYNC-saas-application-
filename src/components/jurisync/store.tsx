import { createContext, useContext, useState, type ReactNode } from "react";
import { demoAnalyses, type Analysis } from "@/lib/jurisync";
type Store = {
  analyses: Analysis[];
  active: Analysis | null;
  add: (analysis: Analysis) => void;
  select: (id: string) => void;
  reset: () => void;
  workspaceName: string;
  setWorkspaceName: (name: string) => void;
  rightsStatus: Record<string, string>;
  setRightsStatus: (name: string, status: string) => void;
};
const Context = createContext<Store | null>(null);
export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [analyses, setAnalyses] = useState(demoAnalyses);
  const [active, setActive] = useState<Analysis | null>(demoAnalyses[0] ?? null);
  const [workspaceName, setWorkspaceName] = useState("My workspace");
  const [rightsStatus, setStatuses] = useState<Record<string, string>>({});
  const add = (analysis: Analysis) => {
    setAnalyses((prev) => [analysis, ...prev]);
    setActive(analysis);
    setStatuses({});
  };
  const select = (id: string) => {
    const found = analyses.find((a) => a.id === id);
    if (found) {
      setActive(found);
      setStatuses({});
    }
  };
  const reset = () => {
    setAnalyses([]);
    setActive(null);
    setStatuses({});
  };
  return (
    <Context.Provider
      value={{
        analyses,
        active,
        add,
        select,
        reset,
        workspaceName,
        setWorkspaceName,
        rightsStatus,
        setRightsStatus: (name, status) => setStatuses((prev) => ({ ...prev, [name]: status })),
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
