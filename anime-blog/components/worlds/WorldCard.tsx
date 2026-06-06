import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Flag, ScrollText } from "lucide-react";
import type { ContentDocument } from "@/lib/content";
import type { WorldFrontmatter } from "@/lib/content-types";
import { TagBadge } from "@/components/ui/TagBadge";

export function WorldCard({ world }: { world: ContentDocument<WorldFrontmatter> }) {
  return (
    <article className="archive-panel archive-card group overflow-hidden">
      <Link href={`/worlds/${world.data.slug}`} className="block">
        <div className="relative aspect-[16/8] overflow-hidden">
          <Image
            src={world.data.cover}
            alt={world.data.name}
            fill
            loading="eager"
            unoptimized
            sizes="(max-width: 900px) 100vw, 50vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
          <span className="absolute bottom-4 left-5 text-xs tracking-[0.18em] text-white/75">
            WORLD ARCHIVE
          </span>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl tracking-[0.08em]">{world.data.name}</h2>
              <p className="mt-2 text-sm text-accent">{world.data.type}</p>
            </div>
            <ArrowUpRight size={18} className="text-muted transition group-hover:text-accent" />
          </div>
          <p className="mt-4 line-clamp-3 leading-7 text-muted">{world.data.description}</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-y border-archive py-4 text-xs text-muted">
            <span className="flex items-center gap-2">
              <Flag size={14} className="text-accent" />
              {world.data.factions.length} 个主要势力
            </span>
            <span className="flex items-center gap-2">
              <ScrollText size={14} className="text-accent" />
              {world.data.characterSlugs.length} 位关联角色
            </span>
          </div>
        </div>
      </Link>
      <div className="flex flex-wrap gap-2 px-6 pb-6">
        {world.data.tags.map((tag) => (
          <TagBadge key={tag} href={`/tags/${encodeURIComponent(tag)}`}>{`#${tag}`}</TagBadge>
        ))}
      </div>
    </article>
  );
}
