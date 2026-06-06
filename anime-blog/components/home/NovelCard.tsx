import Image from "next/image";
import Link from "next/link";
import { BookOpen, CalendarDays, ChevronRight, LibraryBig } from "lucide-react";
import { TagBadge } from "@/components/ui/TagBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { NovelSummary } from "@/lib/content-types";

export function NovelCard({
  novel,
  featured = false,
  detailed = false,
  priority = false
}: {
  novel: NovelSummary;
  featured?: boolean;
  detailed?: boolean;
  priority?: boolean;
}) {
  if (detailed) {
    return (
      <article className="archive-card hover-lift grid overflow-hidden sm:grid-cols-[190px_1fr]">
        <Link
          href={`/novels/${novel.slug}`}
          className="image-tint relative min-h-72 sm:min-h-full"
          aria-label={`查看《${novel.title}》`}
        >
          <Image
            src={novel.cover}
            alt={novel.title}
            fill
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 640px) 100vw, 190px"
            className="object-cover transition-transform duration-700 hover:scale-[1.04]"
          />
        </Link>
        <div className="flex min-w-0 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge>{novel.status}</StatusBadge>
            {novel.category ? <TagBadge>{novel.category}</TagBadge> : null}
            {novel.updatedAt ? (
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <CalendarDays size={13} />
                {novel.updatedAt}
              </span>
            ) : null}
          </div>
          <h2 className="font-display mt-4 text-2xl tracking-wider">
            <Link
              href={`/novels/${novel.slug}`}
              className="transition-colors hover:text-[color:var(--accent)]"
            >
              {novel.title}
            </Link>
          </h2>
          <p className="mt-2 text-sm text-accent">{novel.subtitle}</p>
          <p className="mt-4 line-clamp-3 text-sm leading-7 text-muted">
            {novel.synopsis}
          </p>
          {novel.tags ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {novel.tags.map((tag) => (
                <TagBadge key={tag} href={`/tags/${encodeURIComponent(tag)}`}>
                  {`#${tag}`}
                </TagBadge>
              ))}
            </div>
          ) : null}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6 text-xs text-muted">
            <div>
              <p className="flex items-center gap-2">
                <LibraryBig size={14} className="text-accent" />
                {novel.chapters} 章 · {novel.author}
              </p>
              <p className="mt-2">最新：{novel.latestChapter}</p>
            </div>
            <Link
              href={`/novels/${novel.slug}`}
              className="flex items-center gap-1.5 text-accent"
            >
              打开卷宗
              <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  if (!featured) {
    return (
      <Link
        href={`/novels/${novel.slug}`}
        className="archive-card group grid grid-cols-[76px_1fr_auto] items-center gap-3 p-3"
      >
        <div className="relative aspect-square overflow-hidden rounded">
          <Image src={novel.cover} alt="" fill sizes="76px" className="object-cover" />
        </div>
        <div>
          <h3 className="font-display group-hover:text-[color:var(--accent)]">{novel.title}</h3>
          <p className="mt-1 text-xs text-muted">{novel.latestChapter}</p>
        </div>
        <ChevronRight size={16} className="text-muted" />
      </Link>
    );
  }

  return (
    <article className="archive-card relative min-h-80 overflow-hidden">
      <Image
        src={novel.cover}
        alt={novel.title}
        fill
        priority
        sizes="(max-width: 768px) 100vw, 60vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07111b]/95 via-[#07111b]/72 to-transparent" />
      <div className="relative z-10 flex min-h-80 max-w-xl flex-col justify-center p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-3">
          <BookOpen size={18} className="text-accent" />
          <StatusBadge>{novel.status}</StatusBadge>
        </div>
        <h3 className="font-display text-2xl tracking-wider text-white sm:text-3xl">
          {novel.title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-white/68">{novel.synopsis}</p>
        <p className="mt-5 text-sm text-white/85">最新章：{novel.latestChapter}</p>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-[color:var(--accent)]"
            style={{ width: `${novel.progress}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-xs text-white/50">
          <span>{novel.chapters} 章</span>
          <span>{novel.progress}%</span>
        </div>
        <Link
          href={`/novels/${novel.slug}`}
          className="mt-6 inline-flex w-fit items-center gap-2 border-b border-[color:var(--accent)] pb-1 text-sm text-accent"
        >
          继续阅读
          <ChevronRight size={15} />
        </Link>
      </div>
    </article>
  );
}
