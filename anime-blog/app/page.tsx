import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Archive, Quote } from "lucide-react";
import { ArtworkCard } from "@/components/home/ArtworkCard";
import { CharacterCard } from "@/components/home/CharacterCard";
import { HeroSection } from "@/components/home/HeroSection";
import { NovelCard } from "@/components/home/NovelCard";
import { PostCard } from "@/components/home/PostCard";
import { SiteStatus } from "@/components/home/SiteStatus";
import { WorldCard } from "@/components/home/WorldCard";
import { artworks, characters, novels, posts, worlds } from "@/data/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/"
  }
};

function SectionHeader({
  title,
  href,
  label = "查看全部"
}: {
  title: string;
  href: string;
  label?: string;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <h2 className="section-title">{title}</h2>
      <Link
        href={href}
        className="flex items-center gap-2 text-xs tracking-wider text-muted hover:text-[color:var(--accent)]"
      >
        {label}
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <div className="site-container relative z-10 -mt-8 pb-10">
        <section className="archive-panel home-section p-4 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1.05fr_0.62fr]">
            <div>
              <SectionHeader title="最新文章" href="/posts" />
              <PostCard post={posts[0]} featured />
            </div>
            <div className="lg:pt-12">
              {posts.slice(1).map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
            <aside className="rounded-md border border-archive bg-[color:var(--surface-muted)] p-4">
              <h3 className="font-display flex items-center gap-2 text-base tracking-wider">
                <Archive size={16} className="text-accent" />
                归档索引
              </h3>
              <div className="thin-divider my-4" />
              {[
                ["2026 年", "23"],
                ["2025 年", "31"],
                ["2024 年", "27"],
                ["更早以前", "42"]
              ].map(([year, count]) => (
                <Link
                  key={year}
                  href="/archive"
                  className="flex justify-between border-b border-archive py-3 text-sm last:border-0 hover:text-[color:var(--accent)]"
                >
                  <span>{year}</span>
                  <span className="text-muted">({count})</span>
                </Link>
              ))}
              <div className="mt-5 rounded-md border border-archive p-4 text-center text-muted">
                <Quote size={23} className="mx-auto mb-3 text-accent" />
                <p className="font-display text-sm leading-7">
                  今天也把一小段幻想
                  <br />
                  保存下来吧。
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="archive-panel home-section mt-5 p-4 sm:p-6">
          <SectionHeader title="小说连载" href="/novels" />
          <div className="grid gap-5 lg:grid-cols-[1.55fr_0.85fr]">
            <NovelCard novel={novels[0]} featured />
            <div className="grid content-start gap-3">
              {novels.map((novel) => (
                <NovelCard key={novel.slug} novel={novel} />
              ))}
              <div className="rounded-md border border-archive p-5">
                <Quote size={20} className="mb-3 text-accent" />
                <p className="font-display leading-7">
                  故事会忘记结局，
                  <br />
                  但记得每一个句子。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="archive-panel home-section mt-5 p-4 sm:p-6">
          <SectionHeader title="AI 作品" href="/artworks" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {artworks.map((artwork) => (
              <ArtworkCard key={artwork.slug} artwork={artwork} />
            ))}
          </div>
        </section>

        <section className="mt-5 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="archive-panel rounded-lg p-4 sm:p-6">
            <SectionHeader title="角色设定" href="/characters" />
            {characters.map((character) => (
              <CharacterCard key={character.slug} character={character} />
            ))}
            <Link
              href="/characters"
              className="mt-4 flex items-center justify-center gap-2 rounded-md border border-archive py-3 text-xs tracking-widest text-muted hover:border-[color:var(--border-strong)] hover:text-[color:var(--accent)]"
            >
              更多角色
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="archive-panel relative overflow-hidden rounded-lg p-4 sm:p-6">
            <div className="absolute inset-0 opacity-15">
              <Image
                src="/images/archive-library.png"
                alt=""
                fill
                sizes="60vw"
                className="object-cover"
              />
            </div>
            <div className="relative z-10">
              <SectionHeader title="世界观入口" href="/worlds" />
              <div className="grid gap-7 rounded-md border border-archive bg-[color:var(--surface)] p-5 sm:grid-cols-2">
                {worlds.map((world) => (
                  <WorldCard key={world.name} {...world} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <SiteStatus />
      </div>
    </>
  );
}
