import { useState, useMemo } from "react";
import type { list } from "../types/Personlisttype";
import { PersonListContext } from "./Personlistcontext";
import type { ReactNode } from "react";

export function ListContexProvider({ children }: { children: ReactNode }) {
  const [List, setPersonList] = useState<list | null>(null);

  // Memoize the context value to prevent unnecessary re-renders of consumers
  // and to keep reference stable when List changes
  const value = useMemo(() => ({ List, setPersonList }), [List]);

  return (
    <PersonListContext.Provider value={value}>
      {children}
    </PersonListContext.Provider>
  );
}
