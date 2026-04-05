import { useState } from "react";

export default function AgentThoughts({ thoughts }) {
  const [open, setOpen] = useState(false);

  if (!thoughts.length) return null;

  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      {/* Header */}
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <h3 className="font-medium text-purple-400">
          🧠 Agent Thoughts
        </h3>
        <span className="text-sm text-gray-400">
          {open ? "Hide" : "Show"}
        </span>
      </div>

      {/* Content */}
      {open && (
        <div className="mt-3 space-y-2 text-sm text-gray-300">
          {thoughts.map((t, i) => (
            <div
              key={i}
              className="bg-white/5 p-3 rounded-md border border-white/10"
            >
              <p className="text-xs text-gray-400 mb-1">
                {t.task_id || "system"}
              </p>
              <p>{t.thought}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}