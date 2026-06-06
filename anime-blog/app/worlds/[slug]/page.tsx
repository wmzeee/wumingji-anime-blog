import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPinned } from "lucide-react";
import { notFound } from "next/navigation";
import { FactionList } from "@/components/worlds/FactionList";
import { PowerSystemBlock } from "@/components/worlds/PowerSystemBlock";
import { TimelineBlock } from "@/components/worlds/TimelineBlock";
import { WorldArchivePanel } from "@/components/worlds/WorldArchivePanel";
import { WorldDetail } from "@/components/worlds/WorldDetail";
import { TagBadge } from "@/components/ui/TagBadge";
import {
  getCharactersForWorld,
  getMarkdownSections,
  getNovelsForWorld,
  getWorldBySlug,
  getWorlds
} from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getWorlds().map((item) => ({ slug: item.data.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const world = getWorldBySlug((await params).slug);
  return world
    ? {
        title: world.data.name,
        description: world.data.description,
        alternates: {
          canonical: `/worlds/${world.data.slug}`
        }
      }
    : { title: "世界档案不存在" };
}

function lines(value = "") {
  return value.split(/\r?\n/).map((line) => line.replace(/^[-*]\s+/, "").replace(/\*\*/g, "").trim()).filter(Boolean);
}

export default async function WorldPage({ params }: Props) {
  const world = getWorldBySlug((await params).slug);
  if (!world) notFound();

  const sections = getMarkdownSections(world.content);
  const characters = getCharactersForWorld(world.data.slug);
  const novels = getNovelsForWorld(world.data.slug);
  const findSection = (pattern: RegExp) => sections.find((section) => pattern.test(section.title))?.body ?? "";
  const places = lines(findSection(/地点|区域|组织/));
  const events = lines(findSection(/事件|年表/));
  const power = findSection(/力量|术法|技能/);
  const clues = lines(findSection(/伏笔|道具|规则/));

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-24 sm:pt-28">
      <Link href="/worlds" className="mb-5 inline-flex items-center gap-2 text-sm text-muted hover:text-accent"><ArrowLeft size={15} /> 返回世界资料库</Link>
      <header className="archive-panel relative min-h-[480px] overflow-hidden rounded-lg">
        <Image src={world.data.cover} alt={world.data.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/15" />
        <div className="relative flex min-h-[480px] max-w-3xl flex-col justify-end p-6 text-white sm:p-10 lg:p-14">
          <p className="text-xs tracking-[0.2em] text-white/65">WORLD ARCHIVE / {world.data.slug}</p>
          <h1 className="font-display mt-4 text-4xl tracking-[0.1em] sm:text-6xl">{world.data.name}</h1>
          <p className="mt-3 text-lg text-[color:var(--accent)]">{world.data.type}</p>
          <p className="mt-5 leading-8 text-white/75">{world.data.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">{world.data.tags.map((tag) => <TagBadge key={tag} href={`/tags/${encodeURIComponent(tag)}`}>{`#${tag}`}</TagBadge>)}</div>
        </div>
      </header>

      <section className="archive-panel mt-6 rounded-lg p-6 sm:p-8">
        <h2 className="flex items-center gap-3 font-display text-2xl tracking-[0.08em]"><MapPinned className="text-accent" /> 世界地图</h2>
        <div className="mt-5 grid min-h-64 place-items-center rounded-md border border-dashed border-archive bg-[color:var(--surface-muted)] text-center text-sm text-muted">
          地图绘制与交互标记预留区域
        </div>
      </section>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[330px_minmax(0,1fr)]">
        <aside className="space-y-5 lg:sticky lg:top-24">
          <FactionList factions={world.data.factions} />
          <PowerSystemBlock text={power} />
          <TimelineBlock items={events.length ? events : ["世界建立记录缺失", "最近一次设定更新：" + world.data.updatedAt]} />
        </aside>
        <main className="min-w-0 space-y-5">
          <WorldDetail sections={sections} />
          <WorldArchivePanel places={places} clues={clues} />
          <section className="archive-panel rounded-lg p-6 sm:p-8">
            <h2 className="font-display text-2xl tracking-[0.08em]">关联角色与小说</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {characters.map((character) => <Link key={character.data.slug} href={`/characters/${character.data.slug}`} className="rounded-md border border-archive p-4 hover:border-[color:var(--border-strong)]"><p>{character.data.name}</p><p className="mt-1 text-xs text-muted">{character.data.identity}</p></Link>)}
              {novels.map((novel) => <Link key={novel.data.slug} href={`/novels/${novel.data.slug}`} className="rounded-md border border-archive p-4 hover:border-[color:var(--border-strong)]"><p>{novel.data.title}</p><p className="mt-1 text-xs text-muted">关联小说</p></Link>)}
              {characters.length + novels.length === 0 ? <p className="text-sm text-muted">尚无关联档案。</p> : null}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
