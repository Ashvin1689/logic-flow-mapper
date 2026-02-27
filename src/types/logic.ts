export type NodeID = string;

export interface LogicNode {
  id: NodeID;
  condition: string;
  children: NodeID[];
}

export interface LogicGraph {
  nodes: Record<NodeID, LogicNode>;
  rootId: NodeID;
  hasCycle: boolean;
}