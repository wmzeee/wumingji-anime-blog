import type { Metadata } from "next";
import { UsersRound } from "lucide-react";
import { CharacterCard } from "@/components/characters/CharacterCard";
import { getCharacters } from "@/lib/content";

export const metadata: Metadata = {
  title: "角色设定集",
  description: "幻想乡档案馆收录的角色身份、外貌、关系与生成提示词。",
  alternates: { canonical: "/characters" }
};

export default function CharactersPage() {
  const characters = getCharacters();

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32">
      <header className="archive-panel rounded-lg p-6 sm:p-9 lg:p-12">
        <UsersRound className="text-accent" size={32} />
        <h1 className="font-display mt-5 text-4xl tracking-[0.1em] sm:text-6xl">角色设定集</h1>
        <p className="mt-5 max-w-2xl leading-8 text-muted">
          收录在废稿、小说与异常世界线中出现过的人物。即使故事被删除，角色的名字仍会留在这里。
        </p>
        <p className="mt-7 text-sm text-accent">{characters.length} 份角色档案已归档</p>
      </header>
      <main className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {characters.map((character) => (
          <CharacterCard key={character.data.slug} character={character} />
        ))}
      </main>
    </div>
  );
}
