export default function RunHeader({ run }) {
  if (!run) {
    return (
      <div className="p-6 rounded-xl bg-white/5 backdrop-blur border border-white/10">
        <p className="text-gray-400">No active run</p>
      </div>
    );
  }

  const statusColor = {
    running: "bg-blue-500/20 text-blue-400",
    complete: "bg-green-500/20 text-green-400",
    failed: "bg-red-500/20 text-red-400",
  };

  return (
    <div className="p-6 rounded-xl bg-white/5 backdrop-blur border border-white/10 shadow-lg">
      <h2 className="text-xl font-semibold mb-2">{run.query}</h2>

      <span
        className={`px-3 py-1 rounded-full text-sm ${statusColor[run.status]}`}
      >
        {run.status}
      </span>
    </div>
  );
}