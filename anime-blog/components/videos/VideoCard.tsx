import Image from "next/image";
import Link from "next/link";
import { Clapperboard, Play, Video } from "lucide-react";
import { TagBadge } from "@/components/ui/TagBadge";
import type { VideoRecord } from "@/lib/content-types";

export function VideoCard({
  video,
  priority = false
}: {
  video: VideoRecord;
  priority?: boolean;
}) {
  return (
    <article className="archive-card hover-lift overflow-hidden">
      <div className="group">
        <Link href={`/videos/${video.slug}`} className="block">
        <div className="image-tint relative aspect-video">
          <Image
            src={video.cover}
            alt={video.title}
            fill
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <span className="absolute left-1/2 top-1/2 z-20 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-sm">
            <Play size={22} fill="currentColor" />
          </span>
          <span className="absolute bottom-4 left-4 z-20 flex items-center gap-2 text-xs text-white/75">
            <Video size={14} />
            {video.platform}
          </span>
        </div>
        <div className="p-5 sm:p-6">
          <p className="flex items-center gap-2 text-xs tracking-wider text-accent">
            <Clapperboard size={14} />
            {video.project}
          </p>
          <h2 className="font-display mt-3 text-2xl tracking-wide group-hover:text-[color:var(--accent)]">
            {video.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">{video.description}</p>
        </div>
        </Link>
        <div className="px-5 pb-5 sm:px-6 sm:pb-6">
          <div className="flex flex-wrap gap-2">
            {video.tags.map((tag) => (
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
