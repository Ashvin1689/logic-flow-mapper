import { createContext, useContext } from "react";
import { LogicGraph } from "../types/logic";

export const LogicGraphContext = createContext<{
  state: LogicGraph;
  dispatch: React.Dispatch<any>;
} | null>(null);

export function useLogicGraph() {
  const context = useContext(LogicGraphContext);
  if (!context) {
    throw new Error("useLogicGraph must be used within provider");
  }
  return context;
}