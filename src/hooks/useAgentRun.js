import { useState } from "react";

export default function useAgentRun() {
  const [run, setRun] = useState(null);
  const [tasks, setTasks] = useState({});
  const [finalOutput, setFinalOutput] = useState(null);
  const [thoughts, setThoughts] = useState([]);

  function handleEvent(event) {
    switch (event.type) {
      // 🔹 Run started
      case "run_started":
        setRun({
          id: event.run_id,
          query: event.query,
          status: "running",
          startTime: Date.now(),
        });
        break;
      case "agent_thought":
  setThoughts((prev) => [
    ...prev,
    {
      task_id: event.task_id,
      thought: event.thought,
      timestamp: event.timestamp,
    },
  ]);
  break;
      // 🔹 Task created
      case "task_spawned":
        setTasks((prev) => ({
          ...prev,
          [event.task_id]: {
            id: event.task_id,
            label: event.label,
            agent: event.agent,
            status: "pending",
            outputs: [],
            parallel_group: event.parallel_group,
            depends_on: event.depends_on || [],
            history: [], // for retry/cancel tracking
            error: null,
            reason: null,
          },
        }));
        break;

      // 🔹 Task status update (🔥 IMPORTANT)
      case "task_update":
        setTasks((prev) => {
          const oldTask = prev[event.task_id];

          return {
            ...prev,
            [event.task_id]: {
              ...oldTask,
              status: event.status,
              error: event.error || null,
              reason: event.reason || null,
              history: [
                ...(oldTask?.history || []),
                {
                  status: event.status,
                  error: event.error,
                  reason: event.reason,
                  timestamp: event.timestamp,
                },
              ],
            },
          };
        });
        break;

      // 🔹 Partial output (streaming)
      case "partial_output":
        setTasks((prev) => ({
          ...prev,
          [event.task_id]: {
            ...prev[event.task_id],
            outputs: [
              ...(prev[event.task_id]?.outputs || []),
              {
                content: event.content,
                isFinal: event.is_final,
                quality: event.quality_score,
              },
            ],
          },
        }));
        break;

      // 🔹 Run completed
      case "run_complete":
        setRun((prev) => ({
          ...prev,
          status: "complete",
          duration: event.duration_ms,
        }));
        setFinalOutput(event.output);
        break;

      // 🔹 Run failed
      case "run_error":
        setRun((prev) => ({
          ...prev,
          status: "failed",
        }));
        break;

      default:
        break;
    }
  }

  return {
    run,
    tasks,
    finalOutput,
    thoughts, // ✅ ADD THIS
    handleEvent,
  };
}