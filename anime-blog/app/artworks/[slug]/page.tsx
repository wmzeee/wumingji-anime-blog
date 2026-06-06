import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Eye,
  EyeOff,
  FolderKanban,
  Sparkles
} from "lucide-react";
import { PromptPanel } from "@/components/artworks/PromptPanel";
import { RelatedArchiveLinks } from "@/components/shared/RelatedArchiveLinks";
import { TagBadge } from "@/components/ui/TagBadge";
import {
  getArtworkBySlug,
  getArtworks,
  getRelatedCharacters,
  getRelatedWorlds
} from "@/lib/content";

type ArtworkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getArtworks().map((artwork) => ({ slug: artwork.slug }));
}

export async function generateMetadata({
  params
}: ArtworkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);

  return artwork
    ? {
        title: artwork.title,
        description: artwork.description,
        alternates: {
          canonical: `/artworks/${artwork.slug}`
        },
        openGraph: {
          title: artwork.title,
          description: artwork.description,
          type: "article",
          images: [artwork.image]
        }
      }
    : { title: "图片档案不存在" };
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);

  if (!artwork) {
    notFound();
  }

  const characters = getRelatedCharacters(artwork.characterSlugs);
  const worlds = getRelatedWorlds(artwork.worldSlugs);

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-24 sm:pt-28">
      <Link
        href="/artworks"
        className="mb-5 inline-flex items-center gap-2 text-sm text-muted hover:text-[color:var(--accent)]"
      >
        <ArrowLeft size={15} />
        返回图片作品集
      </Link>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
        <main className="min-w-0 space-y-6">
          <figure className="archive-panel overflow-hidden rounded-lg p-3">
            <div className="relative min-h-[55vh] overflow-hidden rounded-md bg-black/20">
              <Image
                src={artwork.image}
                alt={artwork.title}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 1000px"
                className="object-contain"
              />
            </div>
          </figure>

          <section className="archive-panel rounded-lg p-6 sm:p-9">
            <p className="text-xs tracking-[0.18em] text-accent">
              {artwork.project}
            </p>
            <h1 className="font-display mt-3 text-3xl tracking-[0.08em] sm:text-5xl">
              {artwork.title}
            </h1>
            <p className="mt-5 max-w-3xl leading-8 text-muted">
              {artwork.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 border-y border-archive py-5 text-sm text-muted">
              <span className="flex items-center gap-2">
                <Sparkles size={15} className="text-accent" />
                {artwork.model}
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays size={15} className="text-accent" />
                {artwork.date}
              </span>
              <span className="flex items-center gap-2">
                <FolderKanban size={15} className="text-accent" />
                {artwork.project}
              </span>
              <span className="flex items-center gap-2">
                {artwork.isPromptPublic ? (
                  <Eye size={15} className="text-accent" />
                ) : (
                  <EyeOff size={15} className="text-accent" />
                )}
                {artwork.isPromptPublic ? "提示词公开" : "提示词私有"}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {artwork.tags.map((tag) => (
                <TagBadge
                  key={tag}
                  href={`/tags/${encodeURIComponent(tag)}`}
                >
                  {`#${tag}`}
                </TagBadge>
              ))}
            </div>
          </section>

          <PromptPanel
            prompt={artwork.isPromptPublic ? artwork.prompt : ""}
            negativePrompt={artwork.isPromptPublic ? artwork.negativePrompt : ""}
            isPublic={artwork.isPromptPublic}
          />
        </main>

        <aside className="lg:sticky lg:top-24">
          <RelatedArchiveLinks characters={characters} worlds={worlds} />
        </aside>
      </div>
    </div>
  );
}
