import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { SearchDocument } from "@/lib/content-types";

const labels: Record<SearchDocument["type"], string> = {
  post: "文章", novel: "小说", chapter: "章节", character: "角色",
  world: "世界观", artwork: "图片", video: "视频", prompt: "提示词"
};

export function SearchResultCard({ item }: { item: SearchDocument }) {
  return (
    <article className="archive-panel overflow-hidden rounded-lg">
      <Link href={item.url} className="grid sm:grid-cols-[150px_1fr]">
        {item.image ? (
          <div className="relative min-h-36 bg-[color:var(--surface-muted)]">
            <Image src={item.image} alt="" fill sizes="150px" className="object-cover" />
          </div>
        ) : (
          <div className="grid min-h-28 place-items-center bg-[color:var(--surface-muted)] text-xs tracking-[0.18em] text-accent">
            {labels[item.type].toUpperCase()}
          </div>
        )}
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-accent">{labels[item.type]} {item.date ? `· ${item.date}` : ""}</p>
              <h2 className="font-display mt-2 text-xl tracking-[0.06em]">{item.title}</h2>
            </div>
            <ArrowUpRight size={17} className="shrink-0 text-muted" />
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-7 text-muted">{item.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {item.tags.slice(0, 4).map((tag) => <span key={tag} className="text-xs text-accent">#{tag}</span>)}
          </div>
        </div>
      </Link>
    </article>
  );
}
