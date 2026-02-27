import NodeView from "./NodeView";
import { useLogicGraph } from "../context/LogicGraphContext";

export default function GraphView() {
  const { state } = useLogicGraph();
  const root = state.nodes[state.rootId];
  console.log(root,"root");
  const isLogicReady = root.condition.trim() !== "" && root.children.length > 0 && !state.hasCycle;

  return (
    <div className="p-6">
      <h1 className="text-lg font-semibold mb-4">
        Logic Flow Mapper
      </h1>

      {state.hasCycle && (
        <p className="text-red-600 text-sm mb-2">
          Invalid logic loop detected
        </p>
      )}

      <NodeView id={state.rootId} />

      <button disabled={!isLogicReady}
        onClick={() => {console.log("Logic graph is valid and ready");}}
        className={`mt-4 px-4 py-2 rounded ${isLogicReady ? "bg-green-600 text-white" : "bg-gray-400 cursor-not-allowed" }`}
      >
        Simulate Logic
      </button>
    </div>
  );
}