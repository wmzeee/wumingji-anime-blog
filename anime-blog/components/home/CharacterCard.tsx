import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { characters } from "@/data/site";

export function CharacterCard({ character }: { character: (typeof characters)[number] }) {
  const isMascot = character.slug === "night-assistant";

  return (
    <Link
      href={`/characters/${character.slug}`}
      className="group grid grid-cols-[58px_1fr_auto] items-center gap-4 border-b border-archive py-3 last:border-0"
    >
      <div className="relative size-14 overflow-hidden rounded-md border border-archive">
        <Image
          src={character.image}
          alt=""
          fill
          sizes="58px"
          className="object-cover"
        />
      </div>
      <div>
        <div className="flex flex-wrap items-baseline gap-2">
          <h3 className="font-display text-lg tracking-wider group-hover:text-[color:var(--accent)]">
            {isMascot ? "无名姬" : character.name}
          </h3>
          <span className="text-[10px] uppercase tracking-widest text-muted">
            {character.accent}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted">
          {isMascot ? "数据之影 / 幻想档案管理员" : character.role}
        </p>
      </div>
      <ChevronRight size={16} className="text-muted" />
    </Link>
  );
}
