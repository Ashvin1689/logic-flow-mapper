import { LogicGraphProvider } from "./context/LogicGraphProvider";
import GraphView from "./components/GraphView";

export default function App() {
  return (
    <LogicGraphProvider>
      <GraphView />
    </LogicGraphProvider>
  );
}