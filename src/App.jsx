import { useEffect } from "react";
import useAgentRun from "./hooks/useAgentRun"; // ✅ ADD THIS
import { startMockRun } from "./mock/emitter";
import events from "./mock/fixtures/run_success.json";

import RunHeader from "./components/RunHeader";
import TaskList from "./components/TaskList";
import AgentThoughts from "./components/AgentThoughts";
import FinalOutput from "./components/FinalOutput";

export default function App() {
  const { run, tasks, finalOutput, handleEvent, thoughts } = useAgentRun();

  useEffect(() => {
    startMockRun(events, handleEvent);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <RunHeader run={run} />
      <AgentThoughts thoughts={thoughts} />  {/* ✅ ADD HERE */}
      <TaskList tasks={tasks} />
      <FinalOutput output={finalOutput} />
    </div>
  );
}