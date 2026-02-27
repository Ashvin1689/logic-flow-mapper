import { useReducer } from "react";
import { LogicGraphContext } from "./LogicGraphContext";
import { logicGraphReducer } from "../reducer/logicGraphReducer";
import { LogicGraph } from "../types/logic";

const rootId = crypto.randomUUID();

const initialState: LogicGraph = {
  rootId,
  hasCycle: false,
  nodes: {
    [rootId]: {
      id: rootId,
      condition: "",
      children: [],
    },
  },
};

export function LogicGraphProvider({ children,}: { children: React.ReactNode;}) {
  const [state, dispatch] = useReducer( logicGraphReducer, initialState );
  console.log(state,"state in Logic Graph Provider");
  return (
    <LogicGraphContext.Provider value={{ state, dispatch }}>
      {children}
    </LogicGraphContext.Provider>
  );
}