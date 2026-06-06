import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, FileText } from "lucide-react";
import { TagBadge } from "@/components/ui/TagBadge";
import type { PostSummary } from "@/lib/content-types";

export function PostCard({
  post,
  featured = false,
  detailed = false,
  priority = false
}: {
  post: PostSummary;
  featured?: boolean;
  detailed?: boolean;
  priority?: boolean;
}) {
  if (detailed) {
    return (
      <article className="archive-card hover-lift group grid overflow-hidden md:grid-cols-[240px_1fr]">
        <Link
          href={`/posts/${post.slug}`}
          className="image-tint relative min-h-52 md:min-h-full"
          aria-label={`阅读《${post.title}》`}
        >
          <Image
            src={post.cover}
            alt={post.title}
            fill
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 768px) 100vw, 240px"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </Link>
        <div className="flex min-w-0 flex-col p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {post.pinned ? <TagBadge>置顶</TagBadge> : null}
            <TagBadge>{post.category}</TagBadge>
            <span className="text-xs text-muted">{post.date}</span>
          </div>
          <h2 className="font-display text-xl tracking-wide sm:text-2xl">
            <Link
              href={`/posts/${post.slug}`}
              className="transition-colors hover:text-[color:var(--accent)]"
            >
              {post.title}
            </Link>
          </h2>
          <p className="mt-3 line-clamp-2 text-sm leading-7 text-muted">
            {post.excerpt}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <TagBadge key={tag} href={`/tags/${encodeURIComponent(tag)}`}>
                {`#${tag}`}
              </TagBadge>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <Clock3 size={13} />
              {post.readingTime} · {post.wordCount} 字
            </span>
            <Link
              href={`/posts/${post.slug}`}
              className="flex items-center gap-1.5 text-accent"
            >
              <FileText size={14} />
              读取档案
            </Link>
          </div>
        </div>
      </article>
    );
  }

  if (!featured) {
    return (
      <Link
        href={`/posts/${post.slug}`}
        className="archive-list-row group grid grid-cols-[1fr_90px] gap-4 border-b border-archive py-4 last:border-0"
      >
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <TagBadge>{post.category}</TagBadge>
            <span className="text-xs text-muted">{post.date}</span>
          </div>
          <h3 className="font-display text-base tracking-wide group-hover:text-[color:var(--accent)] sm:text-lg">
            {post.title}
          </h3>
          <p className="mt-1 line-clamp-1 text-sm text-muted">{post.excerpt}</p>
        </div>
        <div className="image-tint relative h-18 overflow-hidden rounded-md">
          <Image
            src={post.cover}
            alt=""
            fill
            sizes="90px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="archive-card hover-lift group block overflow-hidden"
    >
      <div className="image-tint relative aspect-[4/3]">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 z-10 p-5">
          <div className="mb-3 flex gap-2">
            {post.pinned ? <TagBadge>置顶</TagBadge> : null}
            <TagBadge>{post.category}</TagBadge>
          </div>
          <h3 className="font-display text-2xl tracking-wider text-white">{post.title}</h3>
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm leading-7 text-muted">{post.excerpt}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <Clock3 size={13} />
            {post.readingTime} · {post.wordCount} 字
          </span>
          <ArrowUpRight size={15} className="text-accent" />
        </div>
      </div>
    </Link>
  );
}
