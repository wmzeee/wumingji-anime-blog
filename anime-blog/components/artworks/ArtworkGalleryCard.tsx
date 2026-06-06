import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import { TagBadge } from "@/components/ui/TagBadge";
import type { ArtworkRecord } from "@/lib/content-types";

const ratios = ["aspect-[4/3]", "aspect-[3/4]", "aspect-square"];

export function ArtworkGalleryCard({
  artwork,
  index,
  priority = false
}: {
  artwork: ArtworkRecord;
  index: number;
  priority?: boolean;
}) {
  return (
    <article className="archive-card hover-lift mb-5 break-inside-avoid overflow-hidden">
      <div className="group">
        <Link href={`/artworks/${artwork.slug}`} className="block">
        <div className={`image-tint relative ${ratios[index % ratios.length]}`}>
          <Image
            src={artwork.image}
            alt={artwork.title}
            fill
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4 text-white">
            <span className="flex items-center gap-2 text-xs">
              <Sparkles size={14} />
              {artwork.model}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-white/70">
              {artwork.isPromptPublic ? <Eye size={13} /> : <EyeOff size={13} />}
              {artwork.isPromptPublic ? "提示词公开" : "提示词私有"}
            </span>
          </div>
        </div>
        <div className="p-5">
          <p className="text-xs tracking-wider text-accent">{artwork.project}</p>
          <h2 className="font-display mt-2 text-xl tracking-wide group-hover:text-[color:var(--accent)]">
            {artwork.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            {artwork.description}
          </p>
        </div>
        </Link>
        <div className="px-5 pb-5">
          <div className="flex flex-wrap gap-2">
            {artwork.tags.map((tag) => (
              <TagBadge key={tag} href={`/tags/${encodeURIComponent(tag)}`}>
                {`#${tag}`}
              </TagBadge>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
