import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, Images, MapPinned } from "lucide-react";
import { notFound } from "next/navigation";
import { CharacterDetail } from "@/components/characters/CharacterDetail";
import { CharacterProfilePanel } from "@/components/characters/CharacterProfilePanel";
import { RelationshipPlaceholder } from "@/components/characters/RelationshipPlaceholder";
import { TagBadge } from "@/components/ui/TagBadge";
import {
  getCharacterBySlug,
  getCharacters,
  getMarkdownSections,
  getNovelsForCharacter,
  getWorldsForCharacter
} from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCharacters().map((item) => ({ slug: item.data.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const character = getCharacterBySlug((await params).slug);
  const displayName =
    character?.data.slug === "night-assistant" ? "无名姬" : character?.data.name;
  return character
    ? {
        title: displayName,
        description: character.data.description,
        alternates: {
          canonical: `/characters/${character.data.slug}`
        }
      }
    : { title: "角色档案不存在" };
}

export default async function CharacterPage({ params }: Props) {
  const character = getCharacterBySlug((await params).slug);
  if (!character) notFound();

  const novels = getNovelsForCharacter(character.data.slug);
  const worlds = getWorldsForCharacter(character.data.slug);
  const sections = getMarkdownSections(character.content);
  const isMascot = character.data.slug === "night-assistant";
  const displayName = isMascot ? "无名姬" : character.data.name;
  const displayIdentity = isMascot
    ? "数据之影 / 幻想档案管理员"
    : character.data.identity;
  const displayAvatar = isMascot
    ? "/images/mascot/wumingji-dark-generated.webp"
    : character.data.avatar;
  const mascotGallery = [
    { src: "/images/mascot/wumingji-dark-generated.webp", label: "宅房夜色 / 深紫" },
    { src: "/images/mascot/wumingji-cool-generated.webp", label: "冷白档案 / 灰白" },
    { src: "/images/mascot/wumingji-pink-generated.webp", label: "樱粉备份 / 柔粉" },
    { src: "/images/mascot/wumingji-gold-generated.webp", label: "黑金夜灯 / 暖金" }
  ];

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-24 sm:pt-28">
      <Link href="/characters" className="mb-5 inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
        <ArrowLeft size={15} /> 返回角色设定集
      </Link>
      <header className="archive-panel overflow-hidden rounded-lg">
        <div className="grid lg:grid-cols-[360px_1fr]">
          <div className="relative min-h-80 lg:min-h-[500px]">
            <Image src={displayAvatar} alt={displayName} fill priority sizes="(max-width:1024px) 100vw, 360px" className="object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
          </div>
          <div className="p-6 sm:p-10 lg:p-12">
            <p className="text-xs tracking-[0.2em] text-accent">CHARACTER / {character.data.slug}</p>
            <h1 className="font-display mt-4 text-4xl tracking-[0.1em] sm:text-6xl">{displayName}</h1>
            <p className="mt-3 text-lg text-accent">{displayIdentity}</p>
            <p className="mt-6 max-w-3xl leading-8 text-muted">{character.data.description}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {character.data.tags.map((tag) => <TagBadge key={tag} href={`/tags/${encodeURIComponent(tag)}`}>{`#${tag}`}</TagBadge>)}
            </div>
            <div className="mt-8 grid gap-4 border-t border-archive pt-6 text-sm sm:grid-cols-2">
              <div className="flex gap-3"><BookOpen className="mt-1 text-accent" size={17} /><div><p className="text-muted">出场作品</p><p className="mt-1">{character.data.works.join("、") || "未公开"}</p></div></div>
              <div className="flex gap-3"><MapPinned className="mt-1 text-accent" size={17} /><div><p className="text-muted">关联世界观</p><p className="mt-1">{worlds.map((world) => world.data.name).join("、") || "未归档"}</p></div></div>
            </div>
          </div>
        </div>
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <main className="min-w-0 space-y-5">
          <CharacterDetail sections={sections} />
          <RelationshipPlaceholder />
          <section className="archive-panel rounded-lg p-6 sm:p-8">
            <h2 className="flex items-center gap-3 font-display text-2xl tracking-[0.08em]"><Images className="text-accent" /> 角色图库</h2>
            {isMascot ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {mascotGallery.map((item) => (
                  <figure key={item.src} className="archive-card overflow-hidden">
                    <div className="relative aspect-[2/3]">
                      <Image
                        src={item.src}
                        alt={`${displayName} ${item.label}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="border-t border-archive px-4 py-3 text-xs tracking-[0.12em] text-muted">
                      {item.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[1, 2, 3].map((item) => <div key={item} className="grid aspect-square place-items-center rounded-md border border-dashed border-archive bg-[color:var(--surface-muted)] text-xs text-muted">立绘 / 表情差分 {item}</div>)}
              </div>
            )}
          </section>
        </main>
        <aside className="space-y-5 lg:sticky lg:top-24">
          <CharacterProfilePanel
            character={{ ...character.data, identity: displayIdentity }}
          />
          <section className="archive-panel rounded-lg p-6">
            <h2 className="font-display text-xl tracking-[0.08em]">关联小说与世界</h2>
            <div className="mt-4 space-y-3 text-sm">
              {novels.map((novel) => <Link key={novel.data.slug} href={`/novels/${novel.data.slug}`} className="block rounded-md border border-archive p-3 hover:border-[color:var(--border-strong)]">{novel.data.title}</Link>)}
              {worlds.map((world) => <Link key={world.data.slug} href={`/worlds/${world.data.slug}`} className="block rounded-md border border-archive p-3 hover:border-[color:var(--border-strong)]">{world.data.name}</Link>)}
              {novels.length + worlds.length === 0 ? <p className="text-muted">尚无关联记录。</p> : null}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
