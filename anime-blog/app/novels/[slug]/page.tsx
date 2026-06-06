import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  LibraryBig,
  PenLine,
  Sparkles
} from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TagBadge } from "@/components/ui/TagBadge";
import { RelatedArchiveLinks } from "@/components/shared/RelatedArchiveLinks";
import {
  getChapterVolumes,
  getChapters,
  getNovelBySlug,
  getNovels,
  getNovelSummary,
  getRelatedCharacters,
  getRelatedWorlds
} from "@/lib/content";

type NovelPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getNovels().map((novel) => ({ slug: novel.data.slug }));
}

export async function generateMetadata({
  params
}: NovelPageProps): Promise<Metadata> {
  const { slug } = await params;
  const novel = getNovelBySlug(slug);

  if (!novel) {
    return { title: "小说档案不存在" };
  }

  return {
    title: novel.data.title,
    description: novel.data.synopsis,
    alternates: {
      canonical: `/novels/${novel.data.slug}`
    },
    openGraph: {
      title: novel.data.title,
      description: novel.data.synopsis,
      type: "book",
      images: [novel.data.cover]
    }
  };
}

export default async function NovelPage({ params }: NovelPageProps) {
  const { slug } = await params;
  const novel = getNovelBySlug(slug);

  if (!novel) {
    notFound();
  }

  const summary = getNovelSummary(novel);
  const chapters = getChapters(slug);
  const volumes = getChapterVolumes(slug);
  const latestChapter = chapters.at(-1);
  const relatedCharacters = getRelatedCharacters(novel.data.characterSlugs);
  const relatedWorlds = getRelatedWorlds(novel.data.worldSlugs);

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32">
      <section className="archive-panel overflow-hidden rounded-lg">
        <div className="grid lg:grid-cols-[330px_minmax(0,1fr)]">
          <div className="image-tint relative min-h-[440px] lg:min-h-[560px]">
            <Image
              src={novel.data.cover}
              alt={novel.data.title}
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 330px"
              className="object-cover"
            />
          </div>
          <div className="relative p-6 sm:p-9 lg:p-12">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge>{novel.data.status}</StatusBadge>
              <TagBadge>{summary.category ?? "小说连载"}</TagBadge>
            </div>
            <h1 className="font-display mt-6 text-4xl tracking-[0.08em] sm:text-6xl">
              {novel.data.title}
            </h1>
            <p className="mt-4 text-lg text-accent">{novel.data.subtitle}</p>
            <p className="mt-7 max-w-3xl leading-8 text-muted">
              {novel.data.synopsis}
            </p>

            <dl className="mt-8 grid gap-4 border-y border-archive py-6 text-sm sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <PenLine size={16} className="text-accent" />
                <dt className="text-muted">作者</dt>
                <dd>{novel.data.author}</dd>
              </div>
              <div className="flex items-center gap-3">
                <LibraryBig size={16} className="text-accent" />
                <dt className="text-muted">项目</dt>
                <dd>{novel.data.project}</dd>
              </div>
              <div className="flex items-center gap-3">
                <CalendarDays size={16} className="text-accent" />
                <dt className="text-muted">最近更新</dt>
                <dd>{novel.data.updatedAt}</dd>
              </div>
              <div className="flex items-center gap-3">
                <BookOpen size={16} className="text-accent" />
                <dt className="text-muted">公开章节</dt>
                <dd>{chapters.length} 章</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-2">
              {novel.data.tags.map((tag) => (
                <TagBadge
                  key={tag}
                  href={`/tags/${encodeURIComponent(tag)}`}
                >
                  {`#${tag}`}
                </TagBadge>
              ))}
            </div>

            {latestChapter ? (
              <Link
                href={`/novels/${slug}/${latestChapter.data.slug}`}
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-[color:var(--accent)] px-5 py-3 text-sm text-[#10151a]"
              >
                阅读最新章节
                <ArrowRight size={16} />
              </Link>
            ) : (
              <p className="mt-8 text-sm text-muted">正文尚在整理，暂未公开章节。</p>
            )}
          </div>
        </div>
      </section>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <main className="archive-panel rounded-lg p-5 sm:p-8">
          <div className="flex items-center gap-3">
            <BookOpen size={19} className="text-accent" />
            <h2 className="font-display text-2xl tracking-wider">分卷与章节</h2>
          </div>
          <div className="thin-divider my-6" />

          {volumes.length > 0 ? (
            <div className="space-y-8">
              {volumes.map((volume) => (
                <section key={volume.title}>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-lg tracking-wide">
                      {volume.title}
                    </h3>
                    <span className="text-xs text-muted">
                      {volume.chapters.length} 章
                    </span>
                  </div>
                  <ol className="mt-4 overflow-hidden rounded-md border border-archive">
                    {volume.chapters.map((chapter) => (
                      <li
                        key={chapter.slug}
                        className="border-b border-archive last:border-0"
                      >
                        <Link
                          href={`/novels/${slug}/${chapter.slug}`}
                          className="group flex flex-col justify-between gap-3 p-4 transition-colors hover:bg-[color:var(--accent-soft)] sm:flex-row sm:items-center"
                        >
                          <div>
                            <span className="font-display group-hover:text-[color:var(--accent)]">
                              {chapter.title}
                            </span>
                            <p className="mt-1 text-xs leading-6 text-muted">
                              {chapter.summary}
                            </p>
                          </div>
                          <time className="shrink-0 text-xs text-muted">
                            {chapter.date}
                          </time>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          ) : (
            <div className="rounded-md border border-dashed border-archive p-8 text-center">
              <Sparkles size={24} className="mx-auto text-accent" />
              <p className="mt-4 text-muted">章节仍在未公开的世界线中整理。</p>
            </div>
          )}
        </main>

        <aside className="space-y-5">
          <RelatedArchiveLinks
            characters={relatedCharacters}
            worlds={relatedWorlds}
          />

          <section className="archive-panel rounded-lg p-5 text-sm">
            <h2 className="font-display tracking-wider">卷宗状态</h2>
            <div className="thin-divider my-4" />
            <dl className="space-y-3 text-muted">
              <div className="flex justify-between gap-4">
                <dt>初次登记</dt>
                <dd className="text-[color:var(--foreground)]">
                  {novel.data.date}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>分卷数量</dt>
                <dd className="text-[color:var(--foreground)]">
                  {volumes.length}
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
    </div>
  );
}
