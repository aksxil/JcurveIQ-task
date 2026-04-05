export default function FinalOutput({ output }) {
  if (!output) return null;

  return (
    <div className="p-6 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/10 border border-green-500/30 shadow-xl">
      <h2 className="text-lg font-bold text-green-400 mb-2">
        Final Analysis
      </h2>

      <p className="text-white leading-relaxed">
        {output.summary}
      </p>
    </div>
  );
}