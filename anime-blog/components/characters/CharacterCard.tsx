import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, MapPinned } from "lucide-react";
import type { ContentDocument } from "@/lib/content";
import type { CharacterFrontmatter } from "@/lib/content-types";
import { TagBadge } from "@/components/ui/TagBadge";

export function CharacterCard({
  character
}: {
  character: ContentDocument<CharacterFrontmatter>;
}) {
  const isMascot = character.data.slug === "night-assistant";
  const displayName = isMascot ? "无名姬" : character.data.name;
  const displayIdentity = isMascot
    ? "数据之影 / 幻想档案管理员"
    : character.data.identity;
  const displayAvatar = isMascot
    ? "/images/mascot/wumingji-dark-generated.webp"
    : character.data.avatar;

  return (
    <article className="archive-panel archive-card group overflow-hidden">
      <Link href={`/characters/${character.data.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-[color:var(--surface-muted)]">
          <Image
            src={displayAvatar}
            alt={displayName}
            fill
            loading="eager"
            unoptimized
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 text-xs tracking-[0.18em] text-white/75">
            CHARACTER FILE
          </span>
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl tracking-[0.08em]">
                {displayName}
              </h2>
              <p className="mt-2 text-sm text-accent">{displayIdentity}</p>
            </div>
            <ArrowUpRight className="mt-1 text-muted transition group-hover:text-accent" size={18} />
          </div>
          <p className="mt-4 line-clamp-3 leading-7 text-muted">
            {character.data.description}
          </p>
          <div className="mt-5 grid gap-2 border-y border-archive py-4 text-xs text-muted">
            <span className="flex items-center gap-2">
              <BookOpen size={14} className="text-accent" />
              {character.data.works.join(" / ") || "未归属作品"}
            </span>
            <span className="flex items-center gap-2">
              <MapPinned size={14} className="text-accent" />
              {character.data.worldSlugs.length} 个关联世界
            </span>
          </div>
        </div>
      </Link>
      <div className="flex flex-wrap gap-2 px-5 pb-5 sm:px-6 sm:pb-6">
        {character.data.tags.map((tag) => (
          <TagBadge key={tag} href={`/tags/${encodeURIComponent(tag)}`}>
            {`#${tag}`}
          </TagBadge>
        ))}
      </div>
    </article>
  );
}
