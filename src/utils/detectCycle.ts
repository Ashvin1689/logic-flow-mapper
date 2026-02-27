import { LogicNode, NodeID } from "../types/logic";

export function detectCycle(nodes: Record<NodeID, LogicNode>, startId: NodeID): boolean {
  const visited = new Set<NodeID>();
  const stack = new Set<NodeID>();

  function dfs(id: NodeID): boolean {
    if (stack.has(id)) return true;
    if (visited.has(id)) return false;

    visited.add(id);
    stack.add(id);

    for (const childId of nodes[id].children) {
      if (dfs(childId)) return true;
    }

    stack.delete(id);
    return false;
  }

  return dfs(startId);
}