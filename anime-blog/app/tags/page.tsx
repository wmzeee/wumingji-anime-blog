import type { Metadata } from "next";
import { Tags } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { TagCloud } from "@/components/tags/TagCloud";
import { getTagDefinitions, getTagUsage } from "@/lib/content";

export const metadata: Metadata = {
  title: "属性标签",
  alternates: { canonical: "/tags" }
};

export default function TagsPage() {
  const tags = getTagDefinitions();
  const usage = getTagUsage();
  const groups = [...new Set(tags.map((tag) => tag.group))];
  return (
    <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32">
      <PageHeader title="属性标签" code="TAGS" icon={Tags} description="像游戏属性一样标记档案。标签可能代表主题、世界、角色、技术，也可能只是某种深夜气味。" meta={`${tags.length} 个正式标签 · ${Object.keys(usage).length} 种内容标签`} />
      <main className="mt-6 space-y-8">
        {groups.map((group) => <section key={group}><h2 className="font-display mb-4 text-2xl tracking-[0.08em]">{group}</h2><TagCloud tags={tags.filter((tag) => tag.group === group)} usage={usage} /></section>)}
      </main>
    </div>
  );
}
