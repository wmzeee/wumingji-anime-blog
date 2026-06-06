import type { Metadata } from "next";
import { Clapperboard, Film, Layers3, Video } from "lucide-react";
import { VideoCard } from "@/components/videos/VideoCard";
import { getVideos } from "@/lib/content";

export const metadata: Metadata = {
  title: "AI 视频作品",
  description: "视频封面、分镜、提示词、台词与制作过程归档。",
  alternates: { canonical: "/videos" }
};

export default function VideosPage() {
  const videos = getVideos();
  const projects = new Set(videos.map((video) => video.project));
  const shots = videos.reduce(
    (total, video) => total + video.storyboard.length,
    0
  );

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32">
      <header className="archive-panel relative overflow-hidden rounded-lg p-6 sm:p-9 lg:p-12">
        <div className="pointer-events-none absolute -right-16 -top-20 size-80 rounded-full bg-[color:var(--accent-soft)] blur-3xl" />
        <div className="relative max-w-3xl">
          <div className="mb-6 flex items-center gap-3 text-xs tracking-[0.22em] text-muted">
            <Film size={16} className="text-accent" />
            ARCHIVE / VIDEOS
          </div>
          <h1 className="font-display text-4xl tracking-[0.1em] sm:text-6xl">
            AI 视频作品
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-muted">
            尚未完成的镜头、循环实验与角色短片，都按项目保存在这间影像档案室。
          </p>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted">
            <span className="flex items-center gap-2">
              <Video size={15} className="text-accent" />
              {videos.length} 份影像档案
            </span>
            <span className="flex items-center gap-2">
              <Clapperboard size={15} className="text-accent" />
              {shots} 个分镜
            </span>
            <span className="flex items-center gap-2">
              <Layers3 size={15} className="text-accent" />
              {projects.size} 个项目
            </span>
          </div>
        </div>
      </header>

      <main className="mt-6 grid gap-6 lg:grid-cols-2">
        {videos.map((video, index) => (
          <VideoCard key={video.slug} video={video} priority={index === 0} />
        ))}
      </main>
    </div>
  );
}
