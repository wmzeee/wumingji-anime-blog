export type TimelineItem = { date: string; title: string; description: string; type: string };

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative ml-3 border-l border-archive pl-7">
      {items.map((item) => (
        <li key={`${item.date}-${item.title}`} className="relative pb-8 last:pb-0">
          <span className="absolute -left-[2.05rem] top-2 size-2.5 rounded-full border-2 border-[color:var(--background)] bg-[color:var(--accent)]" />
          <p className="text-xs tracking-[0.12em] text-accent">{item.date} · {item.type}</p>
          <h2 className="font-display mt-2 text-xl tracking-[0.06em]">{item.title}</h2>
          <p className="mt-2 text-sm leading-7 text-muted">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
