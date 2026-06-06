import Link from "next/link";
import type { TagDefinition } from "@/lib/content-types";

export function TagCloud({ tags, usage }: { tags: TagDefinition[]; usage: Record<string, number> }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tags.map((tag) => (
        <Link key={tag.slug} href={`/tags/${tag.slug}`} className="archive-panel group rounded-lg p-5 hover:border-[color:var(--border-strong)]">
          <div className="flex items-center justify-between gap-4">
            <span className="font-display text-xl tracking-[0.06em]" style={{ color: tag.color }}>#{tag.label}</span>
            <span className="rounded-full border border-archive px-2 py-0.5 text-xs text-muted">{usage[tag.label] ?? 0}</span>
          </div>
          <p className="mt-3 text-xs text-accent">{tag.group}</p>
          <p className="mt-3 text-sm leading-7 text-muted">{tag.description}</p>
        </Link>
      ))}
    </div>
  );
}
