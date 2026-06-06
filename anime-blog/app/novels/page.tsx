import type { Metadata } from "next";
import { BookOpenText, LibraryBig, ScrollText } from "lucide-react";
import { NovelCard } from "@/components/home/NovelCard";
import { getNovelSummaries } from "@/lib/content";

export const metadata: Metadata = {
  title: "小说连载",
  description: "轻小说、短篇实验与尚未抵达结局的世界线。",
  alternates: { canonical: "/novels" }
};

export default function NovelsPage() {
  const novels = getNovelSummaries();
  const chapterCount = novels.reduce(
    (total, novel) => total + novel.chapters,
    0
  );
  const serializingCount = novels.filter(
    (novel) => novel.status === "连载中"
  ).length;

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32">
      <header className="archive-panel relative overflow-hidden rounded-lg p-6 sm:p-9 lg:p-12">
        <div className="pointer-events-none absolute -right-10 -top-24 size-80 rounded-full bg-[color:var(--accent-soft)] blur-3xl" />
        <div className="relative max-w-3xl">
          <div className="mb-6 flex items-center gap-3 text-xs tracking-[0.22em] text-muted">
            <LibraryBig size={16} className="text-accent" />
            ARCHIVE / NOVELS
          </div>
          <h1 className="font-display text-4xl tracking-[0.1em] sm:text-6xl">
            小说连载
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-muted">
            这里保存仍在生长的故事，也保存已经封卷、却偶尔会从页缝里传出雨声的世界。
          </p>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted">
            <span className="flex items-center gap-2">
              <BookOpenText size={15} className="text-accent" />
              {novels.length} 部作品
            </span>
            <span className="flex items-center gap-2">
              <ScrollText size={15} className="text-accent" />
              {chapterCount} 个公开章节
            </span>
            <span>{serializingCount} 部连载中</span>
          </div>
        </div>
      </header>

      <main className="mt-6 grid gap-5 xl:grid-cols-2">
        {novels.map((novel, index) => (
          <NovelCard
            key={novel.slug}
            novel={novel}
            detailed
            priority={index === 0}
          />
        ))}
      </main>
    </div>
  );
}
