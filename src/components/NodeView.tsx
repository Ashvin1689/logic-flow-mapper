import { NodeID } from "../types/logic";
import { useLogicGraph } from "../context/LogicGraphContext";

export default function NodeView({ id }: { id: NodeID }) {
  const { state, dispatch } = useLogicGraph();
  console.log(state,"state");
  const node = state.nodes[id];

  if (!node) return null;

  return (
    <div className={`ml-6 mt-3 p-3 border rounded ${ state.hasCycle ? "border-red-500 bg-red-50" : "border-gray-300" }`} >
      <input className="w-full border px-2 py-1 rounded text-sm"
        placeholder="Enter condition"
        value={node.condition}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_CONDITION",
            id,
            value: e.target.value,
          })
        }
      />

      <button className="mt-2 text-xs bg-blue-500 text-white px-2 py-1 rounded" onClick={() => dispatch({ type: "ADD_NODE", parentId: id })}>
        Add Child
      </button>

      {node.children.map((childId) => (
        <NodeView key={childId} id={childId} />
      ))}
    </div>
  );
}