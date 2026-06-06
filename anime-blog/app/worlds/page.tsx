import type { Metadata } from "next";
import { Database } from "lucide-react";
import { WorldCard } from "@/components/worlds/WorldCard";
import { getWorlds } from "@/lib/content";

export const metadata: Metadata = {
  title: "异世界资料库",
  description: "世界线、势力、地点、力量体系与未回收伏笔的档案入口。",
  alternates: { canonical: "/worlds" }
};

export default function WorldsPage() {
  const worlds = getWorlds();
  return (
    <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32">
      <header className="archive-panel rounded-lg p-6 sm:p-9 lg:p-12">
        <Database className="text-accent" size={32} />
        <h1 className="font-display mt-5 text-4xl tracking-[0.1em] sm:text-6xl">异世界资料库</h1>
        <p className="mt-5 max-w-2xl leading-8 text-muted">
          保存世界规则、势力、地名、术法和重要事件。部分档案来自尚未写完、甚至从未开始的故事。
        </p>
        <p className="mt-7 text-sm text-accent">{worlds.length} 条世界线可访问</p>
      </header>
      <main className="mt-6 grid gap-5 lg:grid-cols-2">
        {worlds.map((world) => <WorldCard key={world.data.slug} world={world} />)}
      </main>
    </div>
  );
}
