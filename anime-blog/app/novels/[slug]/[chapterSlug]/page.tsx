import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpenText,
  CalendarDays,
  Clock3,
  LibraryBig
} from "lucide-react";
import { ChapterBody } from "@/components/novels/ChapterBody";
import { ChapterNav } from "@/components/novels/ChapterNav";
import { ChapterReader } from "@/components/novels/ChapterReader";
import { CommentPlaceholder } from "@/components/shared/CommentPlaceholder";
import {
  countContentWords,
  getChapterBySlug,
  getChapterNavigation,
  getChapterVolumes,
  getChapters,
  getNovelBySlug
} from "@/lib/content";

type ChapterPageProps = {
  params: Promise<{ slug: string; chapterSlug: string }>;
};

export function generateStaticParams() {
  return getChapters().map((chapter) => ({
    slug: chapter.data.novelSlug,
    chapterSlug: chapter.data.slug
  }));
}

export async function generateMetadata({
  params
}: ChapterPageProps): Promise<Metadata> {
  const { slug, chapterSlug } = await params;
  const novel = getNovelBySlug(slug);
  const chapter = getChapterBySlug(slug, chapterSlug);

  if (!novel || !chapter) {
    return { title: "章节不存在" };
  }

  return {
    title: `${chapter.data.title} | ${novel.data.title}`,
    description: chapter.data.summary,
    alternates: {
      canonical: `/novels/${novel.data.slug}/${chapter.data.slug}`
    }
  };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { slug, chapterSlug } = await params;
  const novel = getNovelBySlug(slug);
  const chapter = getChapterBySlug(slug, chapterSlug);

  if (!novel || !chapter) {
    notFound();
  }

  const volumes = getChapterVolumes(slug);
  const navigation = getChapterNavigation(slug, chapterSlug);
  const wordCount = countContentWords(chapter.content);
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 400));

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-24 sm:pt-28">
      <ChapterReader
        novelSlug={slug}
        currentSlug={chapterSlug}
        volumes={volumes}
      >
        <main className="chapter-paper min-w-0 rounded-lg border border-archive px-5 py-8 sm:px-10 sm:py-12 lg:px-14">
          <header className="text-center">
            <Link
              href={`/novels/${slug}`}
              className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-muted hover:text-[color:var(--accent)]"
            >
              <ArrowLeft size={14} />
              返回《{novel.data.title}》
            </Link>
            <p className="mt-8 flex items-center justify-center gap-2 text-xs tracking-[0.2em] text-accent">
              <LibraryBig size={14} />
              {chapter.data.volume}
            </p>
            <h1 className="font-display mx-auto mt-5 max-w-3xl text-3xl leading-tight tracking-[0.06em] sm:text-5xl">
              {chapter.data.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted">
              {chapter.data.summary}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 border-b border-archive pb-7 text-xs text-muted">
              <span className="flex items-center gap-2">
                <BookOpenText size={14} className="text-accent" />
                {novel.data.title}
              </span>
              <time
                className="flex items-center gap-2"
                dateTime={chapter.data.date}
              >
                <CalendarDays size={14} className="text-accent" />
                {chapter.data.date}
              </time>
              <span className="flex items-center gap-2">
                <Clock3 size={14} className="text-accent" />
                {readingMinutes} 分钟 · {wordCount} 字
              </span>
            </div>
          </header>

          <ChapterBody source={chapter.content} />

          <ChapterNav
            novelSlug={slug}
            previous={navigation.previous}
            next={navigation.next}
          />
        </main>
      </ChapterReader>
      <div className="mx-auto mt-6 max-w-4xl">
        <CommentPlaceholder />
      </div>
    </div>
  );
}
