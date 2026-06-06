import Image from "next/image";
import Link from "next/link";
import { Map, Users } from "lucide-react";
import type { RelatedArchiveEntry } from "@/lib/content-types";

function ArchiveGroup({
  title,
  type,
  entries
}: {
  title: string;
  type: "characters" | "worlds";
  entries: RelatedArchiveEntry[];
}) {
  const Icon = type === "characters" ? Users : Map;

  return (
    <section className="archive-panel rounded-lg p-5">
      <h2 className="font-display flex items-center gap-2 tracking-wider">
        <Icon size={17} className="text-accent" />
        {title}
      </h2>
      <div className="thin-divider my-4" />
      {entries.length > 0 ? (
        <div className="space-y-3">
          {entries.map((entry) => {
            const content = (
              <>
              {entry.image ? (
                <span className="relative size-12 shrink-0 overflow-hidden rounded">
                  <Image
                    src={entry.image}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
              ) : null}
              <span className="min-w-0">
                <span className="font-display block truncate group-hover:text-[color:var(--accent)]">
                  {entry.label}
                </span>
                <span className="mt-1 block truncate text-xs text-muted">
                  {entry.description}
                </span>
              </span>
              </>
            );

            return entry.available ? (
              <Link
                key={entry.slug}
                href={`/${type}/${encodeURIComponent(entry.slug)}`}
                className="group flex items-center gap-3 rounded-md border border-archive p-3 hover:border-[color:var(--border-strong)]"
              >
                {content}
              </Link>
            ) : (
              <div
                key={entry.slug}
                aria-disabled="true"
                className="flex items-center gap-3 rounded-md border border-dashed border-archive p-3 opacity-55"
              >
                {content}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm leading-7 text-muted">暂未关联对应档案。</p>
      )}
    </section>
  );
}

export function RelatedArchiveLinks({
  characters,
  worlds
}: {
  characters: RelatedArchiveEntry[];
  worlds: RelatedArchiveEntry[];
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
      <ArchiveGroup title="关联角色" type="characters" entries={characters} />
      <ArchiveGroup title="关联世界观" type="worlds" entries={worlds} />
    </div>
  );
}
