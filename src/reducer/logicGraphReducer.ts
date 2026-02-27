import { LogicGraph, NodeID } from "../types/logic";
import { detectCycle } from "../utils/detectCycle";

type Action = { type: "ADD_NODE"; parentId: NodeID } | { type: "UPDATE_CONDITION"; id: NodeID; value: string } | { type: "LINK_NODE"; fromId: NodeID; toId: NodeID } ;

export function logicGraphReducer(state: LogicGraph, action: Action): LogicGraph {
  switch (action.type) {
    case "ADD_NODE": {
      const id = crypto.randomUUID();

      const nodes = {
        ...state.nodes,
        [id]: { id, condition: "", children: [] },
        [action.parentId]: {
          ...state.nodes[action.parentId],
          children: [...state.nodes[action.parentId].children, id],
        },
      };

      return {
        ...state,
        nodes,
        hasCycle: detectCycle(nodes, state.rootId),
      };
    }

    case "UPDATE_CONDITION":
      return {
        ...state,
        nodes: {
          ...state.nodes,
          [action.id]: {
            ...state.nodes[action.id],
            condition: action.value,
          },
        },
      };

    case "LINK_NODE": {
      if (action.fromId === action.toId) return state;

      const nodes = {
        ...state.nodes,
        [action.fromId]: {
          ...state.nodes[action.fromId],
          children: [
            ...state.nodes[action.fromId].children,
            action.toId,
          ],
        },
      };

      return {
        ...state,
        nodes,
        hasCycle: detectCycle(nodes, state.rootId),
      };
    }

    default:
      return state;
  }
}