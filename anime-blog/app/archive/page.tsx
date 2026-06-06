import type { Metadata } from "next";
import { Archive } from "lucide-react";
import { ArchiveList } from "@/components/archive/ArchiveList";
import { PageHeader } from "@/components/shared/PageHeader";
import { buildSearchIndex } from "@/lib/content";

export const metadata: Metadata = {
  title: "时间归档",
  alternates: { canonical: "/archive" }
};

export default function ArchivePage() {
  const allowed = new Set(["post", "novel", "artwork", "video"]);
  const items = buildSearchIndex().filter((item) => allowed.has(item.type));
  return <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32"><PageHeader title="时间归档" code="ARCHIVE" icon={Archive} description="按年月折叠保存文章、小说与 AI 作品，像翻阅一卷仍在增长的私人档案。" meta={`${items.length} 条带日期记录`} /><main className="mt-6"><ArchiveList items={items} /></main></div>;
}
