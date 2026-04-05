export default function TaskItem({ task }) {
  const statusStyles = {
    running: "border-blue-500",
    complete: "border-green-500",
    failed: "border-red-500",
    cancelled: "border-gray-500",
    pending: "border-gray-700",
  };

  const statusIcons = {
    running: "⏳",
    complete: "✅",
    failed: "❌",
    cancelled: "⚪",
    pending: "🕒",
  };

  return (
    <div
      className={`p-5 rounded-xl border-l-4 bg-white/5 backdrop-blur border border-white/10 
      ${statusStyles[task.status]} transition-all duration-300`}
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">{task.label}</h3>
        <span className="text-xs text-gray-400">{task.agent}</span>
      </div>

      {/* Current Status */}
      <p className="text-sm mt-2">
        {statusIcons[task.status]}{" "}
        <span className="capitalize">{task.status}</span>
      </p>

      {/* History Timeline 🔥 */}
      <div className="mt-3 space-y-1 text-xs text-gray-400">
        {task.history?.map((h, i) => (
          <div key={i} className="flex gap-2 items-start">
            <span>{statusIcons[h.status]}</span>

            <div>
              <span className="capitalize">{h.status}</span>

              {h.error && (
                <p className="text-red-400">{h.error}</p>
              )}

              {h.reason === "sufficient_data" && (
                <p className="text-gray-400">
                  Stopped early — enough data collected
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Outputs */}
      <div className="mt-3 space-y-1 text-sm">
       {task.outputs.map((o, i) => (
  <div
    key={i}
    className="bg-white/5 px-3 py-2 rounded-md border border-white/10"
  >
    {o.content}

    {!o.isFinal && (
      <span className="text-xs text-gray-400 ml-2">
        (partial)
      </span>
    )}
  </div>
))}
      </div>
    </div>
  );
}