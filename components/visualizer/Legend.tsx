const legendItems = [
  { label: "Start", color: "bg-emerald-500" },
  { label: "End", color: "bg-rose-500" },
  { label: "Obstacles", color: "bg-zinc-900" },
  { label: "Open Set", color: "bg-sky-500" },
  { label: "Closed Set", color: "bg-amber-300" },
  { label: "Path", color: "bg-cyan-300" },
];

export function Legend() {
  return (
    <div className="glass-panel rounded-2xl p-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        Legend
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {legendItems.map((item) => (
          <div key={item.label} className="flex items-center gap-2 text-sm text-slate-200">
            <span className={`h-3.5 w-3.5 rounded-sm border border-white/30 ${item.color}`} />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
