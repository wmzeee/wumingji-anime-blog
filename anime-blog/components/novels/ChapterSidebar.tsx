import Link from "next/link";
import { BookOpenText, X } from "lucide-react";
import type { ChapterVolume } from "@/lib/content";

export function ChapterSidebar({
  novelSlug,
  volumes,
  currentSlug,
  mobile = false,
  onClose
}: {
  novelSlug: string;
  volumes: ChapterVolume[];
  currentSlug: string;
  mobile?: boolean;
  onClose?: () => void;
}) {
  return (
    <aside
      className={
        mobile
          ? "archive-panel-strong fixed inset-y-0 left-0 z-[80] w-[min(88vw,340px)] overflow-y-auto p-5"
          : "archive-panel sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-lg p-5"
      }
      aria-label="章节目录"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display flex items-center gap-2 tracking-wider">
          <BookOpenText size={17} className="text-accent" />
          章节目录
        </h2>
        {mobile ? (
          <button
            type="button"
            className="grid size-9 place-items-center rounded-md border border-archive"
            onClick={onClose}
            aria-label="关闭章节目录"
          >
            <X size={16} />
          </button>
        ) : null}
      </div>
      <div className="thin-divider my-4" />
      <div className="space-y-6">
        {volumes.map((volume) => (
          <section key={volume.title}>
            <h3 className="text-xs tracking-wider text-muted">{volume.title}</h3>
            <ol className="mt-3 space-y-1">
              {volume.chapters.map((chapter) => {
                const active = chapter.slug === currentSlug;

                return (
                  <li key={chapter.slug}>
                    <Link
                      href={`/novels/${novelSlug}/${chapter.slug}`}
                      className={`block rounded-md px-3 py-2 text-sm leading-6 transition-colors ${
                        active
                          ? "bg-[color:var(--accent-soft)] text-accent"
                          : "text-muted hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--foreground)]"
                      }`}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                    >
                      {chapter.title}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </aside>
  );
}
