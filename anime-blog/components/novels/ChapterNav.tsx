import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ChapterSummary } from "@/lib/content-types";

export function ChapterNav({
  novelSlug,
  previous,
  next
}: {
  novelSlug: string;
  previous?: ChapterSummary;
  next?: ChapterSummary;
}) {
  return (
    <nav
      className="mt-10 grid gap-3 border-t border-archive pt-6 sm:grid-cols-2"
      aria-label="章节导航"
    >
      {previous ? (
        <Link
          href={`/novels/${novelSlug}/${previous.slug}`}
          className="rounded-md border border-archive p-4 transition-colors hover:border-[color:var(--border-strong)]"
        >
          <span className="flex items-center gap-2 text-xs text-muted">
            <ArrowLeft size={14} />
            上一章
          </span>
          <span className="font-display mt-2 block">{previous.title}</span>
        </Link>
      ) : (
        <span className="rounded-md border border-archive p-4 text-sm text-muted opacity-55">
          已经是第一章
        </span>
      )}

      {next ? (
        <Link
          href={`/novels/${novelSlug}/${next.slug}`}
          className="rounded-md border border-archive p-4 text-right transition-colors hover:border-[color:var(--border-strong)]"
        >
          <span className="flex items-center justify-end gap-2 text-xs text-muted">
            下一章
            <ArrowRight size={14} />
          </span>
          <span className="font-display mt-2 block">{next.title}</span>
        </Link>
      ) : (
        <span className="rounded-md border border-archive p-4 text-right text-sm text-muted opacity-55">
          暂无下一章
        </span>
      )}
    </nav>
  );
}
