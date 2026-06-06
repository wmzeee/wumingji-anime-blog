import type { StoryboardShot } from "@/lib/content-types";

export function StoryboardTable({ shots }: { shots: StoryboardShot[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-archive">
      <div className="hidden grid-cols-[72px_90px_110px_1fr_1fr] gap-4 bg-[color:var(--surface-muted)] px-4 py-3 text-xs tracking-wider text-muted md:grid">
        <span>镜号</span>
        <span>时长</span>
        <span>景别</span>
        <span>画面描述</span>
        <span>台词</span>
      </div>
      <ol>
        {shots.map((shot) => (
          <li
            key={shot.shot}
            className="grid gap-3 border-t border-archive p-4 first:border-t-0 md:grid-cols-[72px_90px_110px_1fr_1fr] md:gap-4"
          >
            <span className="font-display text-accent">#{shot.shot}</span>
            <span className="text-sm">{shot.duration}</span>
            <span className="text-sm text-muted">{shot.framing}</span>
            <p className="text-sm leading-7 text-muted">{shot.description}</p>
            <p className="text-sm leading-7 text-muted">
              {shot.dialogue ?? "—"}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
