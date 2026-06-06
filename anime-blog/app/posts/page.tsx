import type { Metadata } from "next";
import Link from "next/link";
import { Archive, BookOpenText, FolderOpen, Hash } from "lucide-react";
import { PostCard } from "@/components/home/PostCard";
import { TagBadge } from "@/components/ui/TagBadge";
import { getPostSummaries } from "@/lib/content";

export const metadata: Metadata = {
  title: "文章档案",
  description: "随笔、设定、开发记录与被保存下来的奇怪想法。",
  alternates: { canonical: "/posts" }
};

export default function PostsPage() {
  const posts = getPostSummaries().sort(
    (left, right) => Number(Boolean(right.pinned)) - Number(Boolean(left.pinned))
  );
  const categories = [...new Set(posts.map((post) => post.category))];
  const tags = [...new Set(posts.flatMap((post) => post.tags))];
  const totalWords = posts.reduce((total, post) => total + post.wordCount, 0);

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32">
      <header className="archive-panel relative overflow-hidden rounded-lg p-6 sm:p-9 lg:p-12">
        <div className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-[color:var(--accent-soft)] blur-3xl" />
        <div className="relative max-w-3xl">
          <div className="mb-6 flex items-center gap-3 text-xs tracking-[0.22em] text-muted">
            <Archive size={16} className="text-accent" />
            ARCHIVE / POSTS
          </div>
          <h1 className="font-display text-4xl tracking-[0.1em] sm:text-6xl">
            文章档案
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-muted">
            随笔、设定、开发记录，以及那些暂时找不到归属却不应该被删掉的文字。
          </p>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted">
            <span className="flex items-center gap-2">
              <BookOpenText size={15} className="text-accent" />
              {posts.length} 份公开档案
            </span>
            <span className="flex items-center gap-2">
              <FolderOpen size={15} className="text-accent" />
              {categories.length} 个分类
            </span>
            <span className="flex items-center gap-2">
              <Hash size={15} className="text-accent" />
              {totalWords.toLocaleString("zh-CN")} 字
            </span>
          </div>
        </div>
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <main className="space-y-5">
          {posts.map((post, index) => (
            <PostCard
              key={post.slug}
              post={post}
              detailed
              priority={index === 0}
            />
          ))}
        </main>

        <aside className="space-y-5 lg:sticky lg:top-24">
          <section className="archive-panel rounded-lg p-5">
            <h2 className="font-display tracking-wider">分类索引</h2>
            <div className="thin-divider my-4" />
            <div className="space-y-2">
              {categories.map((category) => {
                const count = posts.filter(
                  (post) => post.category === category
                ).length;

                return (
                  <div
                    key={category}
                    className="flex items-center justify-between border-b border-archive py-2 text-sm last:border-0"
                  >
                    <span>{category}</span>
                    <span className="text-xs text-muted">{count}</span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="archive-panel rounded-lg p-5">
            <h2 className="font-display tracking-wider">标签信号</h2>
            <div className="thin-divider my-4" />
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <TagBadge
                  key={tag}
                  href={`/tags/${encodeURIComponent(tag)}`}
                >
                  {`#${tag}`}
                </TagBadge>
              ))}
            </div>
            <Link
              href="/tags"
              className="archive-link mt-5 inline-block text-xs text-muted"
            >
              查看全部标签 →
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
