import { LampDesk, MoonStar } from "lucide-react";

export type ReadingMode = "night" | "paper";

export function ReadingModeToggle({
  mode,
  onChange
}: {
  mode: ReadingMode;
  onChange: (mode: ReadingMode) => void;
}) {
  const nextMode = mode === "night" ? "paper" : "night";

  return (
    <button
      type="button"
      className="flex h-9 items-center gap-2 rounded-md border border-archive px-3 text-xs text-muted hover:border-[color:var(--border-strong)] hover:text-[color:var(--accent)]"
      onClick={() => onChange(nextMode)}
      aria-label={mode === "night" ? "切换到文库模式" : "切换到夜间阅读模式"}
    >
      {mode === "night" ? <LampDesk size={14} /> : <MoonStar size={14} />}
      {mode === "night" ? "文库模式" : "夜间模式"}
    </button>
  );
}
