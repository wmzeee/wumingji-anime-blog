import { Disc3, Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";

export function MusicPlayerPlaceholder() {
  return (
    <section className="archive-panel overflow-hidden rounded-lg">
      <div className="grid gap-0 lg:grid-cols-[360px_1fr]">
        <div className="grid min-h-72 place-items-center bg-[radial-gradient(circle,var(--accent-soft),transparent_65%)]">
          <Disc3 className="text-accent" size={120} strokeWidth={1} />
        </div>
        <div className="p-6 sm:p-9">
          <p className="text-xs tracking-[0.18em] text-accent">NOW PLAYING / PLACEHOLDER</p>
          <h2 className="font-display mt-4 text-3xl tracking-[0.08em]">深夜档案室环境音</h2>
          <p className="mt-3 text-sm text-muted">未绑定音频 · 不使用未经授权音乐</p>
          <div className="mt-8 h-1 rounded-full bg-[color:var(--surface-muted)]"><div className="h-full w-[18%] rounded-full bg-[color:var(--accent)]" /></div>
          <div className="mt-3 flex justify-between text-xs text-muted"><span>00:00</span><span>--:--</span></div>
          <div className="mt-7 flex items-center justify-center gap-6">
            <button disabled aria-label="上一首"><SkipBack /></button><button disabled aria-label="播放" className="grid size-12 place-items-center rounded-full border border-archive bg-[color:var(--accent-soft)] text-accent"><Play /></button><button disabled aria-label="暂停" className="sr-only"><Pause /></button><button disabled aria-label="下一首"><SkipForward /></button>
          </div>
          <div className="mt-7 flex items-center gap-3 text-muted"><Volume2 size={16} /><div className="h-1 flex-1 rounded-full bg-[color:var(--surface-muted)]" /></div>
        </div>
      </div>
    </section>
  );
}
