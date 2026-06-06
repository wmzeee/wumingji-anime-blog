import type { Metadata } from "next";
import { Eye, Images, Layers3, Sparkles } from "lucide-react";
import { ArtworkGalleryCard } from "@/components/artworks/ArtworkGalleryCard";
import { getArtworks } from "@/lib/content";

export const metadata: Metadata = {
  title: "AI 图片作品",
  description: "角色图、场景图、设定图与生成过程记录。",
  alternates: { canonical: "/artworks" }
};

export default function ArtworksPage() {
  const artworks = getArtworks();
  const projects = new Set(artworks.map((artwork) => artwork.project));
  const publicPrompts = artworks.filter(
    (artwork) => artwork.isPromptPublic
  ).length;

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32">
      <header className="archive-panel relative overflow-hidden rounded-lg p-6 sm:p-9 lg:p-12">
        <div className="pointer-events-none absolute -right-16 -top-20 size-80 rounded-full bg-[color:var(--accent-soft)] blur-3xl" />
        <div className="relative max-w-3xl">
          <div className="mb-6 flex items-center gap-3 text-xs tracking-[0.22em] text-muted">
            <Images size={16} className="text-accent" />
            ARCHIVE / ARTWORKS
          </div>
          <h1 className="font-display text-4xl tracking-[0.1em] sm:text-6xl">
            AI 图片作品
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-muted">
            场景、角色与世界线的视觉切片。这里既保存成品，也保存生成模型与提示词公开状态。
          </p>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted">
            <span className="flex items-center gap-2">
              <Sparkles size={15} className="text-accent" />
              {artworks.length} 份作品
            </span>
            <span className="flex items-center gap-2">
              <Layers3 size={15} className="text-accent" />
              {projects.size} 个项目
            </span>
            <span className="flex items-center gap-2">
              <Eye size={15} className="text-accent" />
              {publicPrompts} 份公开提示词
            </span>
          </div>
        </div>
      </header>

      <main className="mt-6 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {artworks.map((artwork, index) => (
          <ArtworkGalleryCard
            key={artwork.slug}
            artwork={artwork}
            index={index}
            priority={index === 0}
          />
        ))}
      </main>
    </div>
  );
}
