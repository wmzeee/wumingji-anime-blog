import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Archive,
  CalendarDays,
  Clock3,
  Heart,
  MessageSquareText,
  PenLine
} from "lucide-react";
import { PostBody } from "@/components/posts/PostBody";
import { RelatedPosts } from "@/components/posts/RelatedPosts";
import { TableOfContents } from "@/components/posts/TableOfContents";
import { CommentPlaceholder } from "@/components/shared/CommentPlaceholder";
import { TagBadge } from "@/components/ui/TagBadge";
import {
  getPostBySlug,
  getPostHeadings,
  getPosts,
  getPostSummary,
  getRelatedPosts
} from "@/lib/content";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.data.slug }));
}

export async function generateMetadata({
  params
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "档案不存在" };
  }

  return {
    title: post.data.title,
    description: post.data.excerpt,
    alternates: {
      canonical: `/posts/${post.data.slug}`
    },
    openGraph: {
      title: post.data.title,
      description: post.data.excerpt,
      type: "article",
      publishedTime: post.data.date,
      modifiedTime: post.data.updatedAt,
      images: [post.data.cover]
    }
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const summary = getPostSummary(post);
  const headings = getPostHeadings(post.content);
  const relatedPosts = getRelatedPosts(slug, 2);

  return (
    <article className="site-container min-h-[80vh] pb-20 pt-24 sm:pt-28">
      <header className="archive-panel overflow-hidden rounded-lg">
        <div className="image-tint relative min-h-[330px] sm:min-h-[430px]">
          <Image
            src={post.data.cover}
            alt={post.data.title}
            fill
            loading="eager"
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover"
          />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-10 lg:p-12">
            <Link
              href="/posts"
              className="mb-5 inline-flex items-center gap-2 text-xs tracking-[0.2em] text-white/70 hover:text-white"
            >
              <Archive size={14} />
              返回文章档案
            </Link>
            <div className="mb-4 flex flex-wrap gap-2">
              {post.data.pinned ? <TagBadge>置顶档案</TagBadge> : null}
              <TagBadge>{post.data.category}</TagBadge>
            </div>
            <h1 className="font-display max-w-4xl text-3xl leading-tight tracking-[0.06em] text-white sm:text-5xl lg:text-6xl">
              {post.data.title}
            </h1>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70 sm:text-base">
              {post.data.excerpt}
            </p>
          </div>
        </div>
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          <section className="archive-panel rounded-lg p-5 sm:p-8 lg:p-10">
            <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-archive pb-6 text-xs text-muted">
              <span className="flex items-center gap-2">
                <PenLine size={14} className="text-accent" />
                {post.data.author}
              </span>
              <time className="flex items-center gap-2" dateTime={post.data.date}>
                <CalendarDays size={14} className="text-accent" />
                {post.data.date}
              </time>
              <span className="flex items-center gap-2">
                <Clock3 size={14} className="text-accent" />
                {summary.readingTime} · {summary.wordCount} 字
              </span>
            </div>

            <PostBody source={post.content} />

            <footer className="mt-10 border-t border-archive pt-6">
              <div className="flex flex-wrap gap-2">
                {post.data.tags.map((tag) => (
                  <TagBadge
                    key={tag}
                    href={`/tags/${encodeURIComponent(tag)}`}
                  >
                    {`#${tag}`}
                  </TagBadge>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-md border border-archive px-4 py-2 text-sm text-muted"
                  title="点赞功能将在后续版本接入"
                >
                  <Heart size={15} />
                  收藏这份档案
                </button>
                <span className="inline-flex items-center gap-2 rounded-md border border-archive px-4 py-2 text-sm text-muted">
                  <MessageSquareText size={15} />
                  评论区预留
                </span>
              </div>
            </footer>
          </section>

          <RelatedPosts posts={relatedPosts} />
          <div className="mt-6">
            <CommentPlaceholder />
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24">
          <TableOfContents headings={headings} />
          <section className="archive-panel rounded-lg p-5 text-sm">
            <h2 className="font-display tracking-wider">档案状态</h2>
            <div className="thin-divider my-4" />
            <dl className="space-y-3 text-muted">
              <div className="flex justify-between gap-4">
                <dt>编号</dt>
                <dd className="text-right text-[color:var(--foreground)]">
                  {post.data.slug}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>最近整理</dt>
                <dd className="text-[color:var(--foreground)]">
                  {post.data.updatedAt ?? post.data.date}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>读取权限</dt>
                <dd className="text-accent">公开</dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </article>
  );
}
