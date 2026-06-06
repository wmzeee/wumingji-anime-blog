import { Minus, Plus, Type } from "lucide-react";

export function FontSizeControl({
  value,
  onChange
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div
      className="flex items-center rounded-md border border-archive"
      aria-label="正文字号"
    >
      <button
        type="button"
        className="grid size-9 place-items-center text-muted hover:text-[color:var(--accent)] disabled:opacity-35"
        onClick={() => onChange(Math.max(16, value - 2))}
        disabled={value <= 16}
        aria-label="减小字号"
      >
        <Minus size={14} />
      </button>
      <span className="flex min-w-14 items-center justify-center gap-1 border-x border-archive px-2 text-xs text-muted">
        <Type size={13} />
        {value}
      </span>
      <button
        type="button"
        className="grid size-9 place-items-center text-muted hover:text-[color:var(--accent)] disabled:opacity-35"
        onClick={() => onChange(Math.min(24, value + 2))}
        disabled={value >= 24}
        aria-label="增大字号"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
