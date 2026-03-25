"use client";

type EditMode = "wall" | "start" | "end";

type ControlsProps = {
  editMode: EditMode;
  setEditMode: (mode: EditMode) => void;
  speed: number;
  setSpeed: (value: number) => void;
  onStart: () => void;
  onReset: () => void;
  onRandomize: () => void;
  isRunning: boolean;
};

const modes: Array<{ value: EditMode; label: string }> = [
  { value: "wall", label: "Walls" },
  { value: "start", label: "Set Start" },
  { value: "end", label: "Set End" },
];

export function Controls({
  editMode,
  setEditMode,
  speed,
  setSpeed,
  onStart,
  onReset,
  onRandomize,
  isRunning,
}: ControlsProps) {
  return (
    <div className="glass-panel rounded-2xl p-4">
      <div className="flex flex-wrap gap-2">
        {modes.map((mode) => (
          <button
            key={mode.value}
            type="button"
            disabled={isRunning}
            onClick={() => setEditMode(mode.value)}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition ${
              editMode === mode.value
                ? "border-cyan-300/70 bg-cyan-400/20 text-cyan-100"
                : "border-white/15 bg-white/5 text-slate-300 hover:border-cyan-200/50"
            } ${isRunning ? "cursor-not-allowed opacity-60" : ""}`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <div className="mb-1 flex items-center justify-between text-sm text-slate-300">
          <span>Animation Speed</span>
          <span>{speed} ms</span>
        </div>
        <input
          type="range"
          min={20}
          max={180}
          step={5}
          value={speed}
          disabled={isRunning}
          onChange={(event) => setSpeed(Number(event.target.value))}
          className="w-full accent-cyan-400"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onStart}
          disabled={isRunning}
          className="glow-button rounded-lg border border-cyan-200/55 bg-gradient-to-r from-cyan-500/35 to-violet-500/35 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Start Visualization
        </button>
        <button
          type="button"
          onClick={onReset}
          disabled={isRunning}
          className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={onRandomize}
          disabled={isRunning}
          className="rounded-lg border border-violet-300/35 bg-violet-500/10 px-4 py-2 text-sm text-violet-100 transition hover:bg-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Random Obstacles
        </button>
      </div>
    </div>
  );
}
