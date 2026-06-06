import type { Metadata } from "next";
import { Search } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SearchBox } from "@/components/search/SearchBox";
import { buildSearchIndex } from "@/lib/content";

export const metadata: Metadata = {
  title: "全站检索",
  alternates: { canonical: "/search" }
};

export default function SearchPage() {
  const index = buildSearchIndex();
  return (
    <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32">
      <PageHeader title="全站检索" code="SEARCH" icon={Search} description="从文章、小说章节、角色、世界观、AI 作品与提示词模板中查找遗失的关键词。" meta={`当前索引收录 ${index.length} 条本地档案`} />
      <SearchBox index={index} />
    </div>
  );
}
