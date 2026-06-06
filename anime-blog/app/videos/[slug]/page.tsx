import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clapperboard,
  Download,
  ListVideo,
  MessageSquareQuote,
  Music2,
  Sparkles,
  Workflow
} from "lucide-react";
import { RelatedArchiveLinks } from "@/components/shared/RelatedArchiveLinks";
import { TagBadge } from "@/components/ui/TagBadge";
import { StoryboardTable } from "@/components/videos/StoryboardTable";
import { VideoPlayerPlaceholder } from "@/components/videos/VideoPlayerPlaceholder";
import {
  getRelatedCharacters,
  getRelatedWorlds,
  getVideoBySlug,
  getVideos
} from "@/lib/content";

type VideoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getVideos().map((video) => ({ slug: video.slug }));
}

export async function generateMetadata({
  params
}: VideoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const video = getVideoBySlug(slug);

  return video
    ? {
        title: video.title,
        description: video.description,
        alternates: {
          canonical: `/videos/${video.slug}`
        },
        openGraph: {
          title: video.title,
          description: video.description,
          type: "video.other",
          images: [video.cover]
        }
      }
    : { title: "视频档案不存在" };
}

export default async function VideoPage({ params }: VideoPageProps) {
  const { slug } = await params;
  const video = getVideoBySlug(slug);

  if (!video) {
    notFound();
  }

  const characters = getRelatedCharacters(video.characterSlugs ?? []);
  const worlds = getRelatedWorlds(video.worldSlugs ?? []);

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-24 sm:pt-28">
      <Link
        href="/videos"
        className="mb-5 inline-flex items-center gap-2 text-sm text-muted hover:text-[color:var(--accent)]"
      >
        <ArrowLeft size={15} />
        返回视频作品集
      </Link>

      <VideoPlayerPlaceholder
        cover={video.cover}
        title={video.title}
        video={video.video}
      />

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
        <main className="min-w-0 space-y-6">
          <section className="archive-panel rounded-lg p-6 sm:p-9">
            <p className="flex items-center gap-2 text-xs tracking-[0.18em] text-accent">
              <Clapperboard size={14} />
              {video.project}
            </p>
            <h1 className="font-display mt-3 text-3xl tracking-[0.08em] sm:text-5xl">
              {video.title}
            </h1>
            <p className="mt-5 max-w-3xl leading-8 text-muted">
              {video.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 border-y border-archive py-5 text-sm text-muted">
              <span className="flex items-center gap-2">
                <Sparkles size={15} className="text-accent" />
                {video.platform}
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays size={15} className="text-accent" />
                {video.date}
              </span>
              <span className="flex items-center gap-2">
                <ListVideo size={15} className="text-accent" />
                {video.storyboard.length} 个镜头
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {video.tags.map((tag) => (
                <TagBadge
                  key={tag}
                  href={`/tags/${encodeURIComponent(tag)}`}
                >
                  {`#${tag}`}
                </TagBadge>
              ))}
            </div>
          </section>

          <section className="archive-panel rounded-lg p-6 sm:p-8">
            <h2 className="font-display flex items-center gap-2 text-xl tracking-wider">
              <ListVideo size={18} className="text-accent" />
              分镜表
            </h2>
            <div className="mt-5">
              <StoryboardTable shots={video.storyboard} />
            </div>
          </section>

          <section className="archive-panel rounded-lg p-6 sm:p-8">
            <h2 className="font-display flex items-center gap-2 text-xl tracking-wider">
              <Sparkles size={18} className="text-accent" />
              视频提示词
            </h2>
            <div className="prompt-block mt-4">{video.prompt}</div>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="archive-panel rounded-lg p-6">
              <h2 className="font-display flex items-center gap-2 text-xl tracking-wider">
                <Music2 size={18} className="text-accent" />
                BGM 信息
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted">{video.bgm}</p>
            </section>

            <section className="archive-panel rounded-lg p-6">
              <h2 className="font-display flex items-center gap-2 text-xl tracking-wider">
                <MessageSquareQuote size={18} className="text-accent" />
                台词
              </h2>
              {video.dialogue.length > 0 ? (
                <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
                  {video.dialogue.map((line) => (
                    <li key={line}>“{line}”</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-muted">本片为无台词环境镜头。</p>
              )}
            </section>
          </div>

          <section className="archive-panel rounded-lg p-6 sm:p-8">
            <h2 className="font-display flex items-center gap-2 text-xl tracking-wider">
              <Workflow size={18} className="text-accent" />
              制作过程
            </h2>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {video.process.map((step, index) => (
                <li
                  key={`${index}-${step}`}
                  className="rounded-md border border-archive p-4"
                >
                  <span className="text-xs text-accent">
                    STEP {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-sm">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </main>

        <aside className="space-y-5 lg:sticky lg:top-24">
          <RelatedArchiveLinks characters={characters} worlds={worlds} />
          {video.download ? (
            <Link
              href={video.download}
              className="archive-panel flex items-center justify-center gap-2 rounded-lg p-4 text-sm text-accent"
            >
              <Download size={16} />
              下载项目文件
            </Link>
          ) : (
            <span className="archive-panel flex items-center justify-center gap-2 rounded-lg p-4 text-sm text-muted">
              <Download size={16} />
              项目文件下载占位
            </span>
          )}
        </aside>
      </div>
    </div>
  );
}
