import { History } from "lucide-react";

export function TimelineBlock({ items }: { items: string[] }) {
  return (
    <section className="archive-panel rounded-lg p-6">
      <h2 className="flex items-center gap-3 font-display text-xl tracking-[0.08em]">
        <History className="text-accent" size={20} /> 年表与重要事件
      </h2>
      <ol className="mt-5 border-l border-archive pl-5">
        {items.map((item, index) => (
          <li key={`${item}-${index}`} className="relative pb-5 text-sm leading-7 text-muted last:pb-0">
            <span className="absolute -left-[1.46rem] top-2 size-2 rounded-full bg-[color:var(--accent)]" />
            {item}
          </li>
        ))}
      </ol>
    </section>
  );
}
