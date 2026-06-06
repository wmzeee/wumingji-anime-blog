import Link from "next/link";
import type { SearchDocument } from "@/lib/content-types";

export function ArchiveList({ items }: { items: SearchDocument[] }) {
  const groups = new Map<string, SearchDocument[]>();
  items.forEach((item) => {
    const key = item.date?.slice(0, 7) || "未标日期";
    groups.set(key, [...(groups.get(key) ?? []), item]);
  });

  return (
    <div className="space-y-6">
      {[...groups].map(([month, entries]) => (
        <section key={month} className="archive-panel rounded-lg p-5 sm:p-7">
          <h2 className="font-display text-2xl tracking-[0.1em]">{month}</h2>
          <div className="mt-5 divide-y divide-[color:var(--border)]">
            {entries.map((item) => (
              <Link key={item.id} href={item.url} className="grid gap-2 py-4 hover:text-accent sm:grid-cols-[110px_1fr_auto] sm:items-center">
                <span className="text-xs text-muted">{item.date}</span>
                <span>{item.title}</span>
                <span className="text-xs text-muted">{item.type}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
