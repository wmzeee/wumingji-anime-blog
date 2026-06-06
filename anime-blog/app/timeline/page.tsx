import type { Metadata } from "next";
import { History } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Timeline, type TimelineItem } from "@/components/timeline/Timeline";
import { buildSearchIndex } from "@/lib/content";

export const metadata: Metadata = { title: "事件时间线" };

export default function TimelinePage() {
  const generated: TimelineItem[] = buildSearchIndex().filter((item) => item.date).slice(0, 10).map((item) => ({ date: item.date!, title: item.title, description: item.description, type: item.type === "chapter" ? "小说更新" : item.type === "character" || item.type === "world" ? "设定修改" : "作品发布" }));
  const items: TimelineItem[] = [{ date: "2026-06-06", title: "无名の幻想乡重新开放", description: "本地内容系统、多主题与第一批档案页面完成迁移。", type: "站点更新" }, ...generated];
  return <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32"><PageHeader title="事件时间线" code="TIMELINE" icon={History} description="站点更新、小说章节、作品发布与设定修改在同一条世界线上汇合。" /><main className="archive-panel mt-6 rounded-lg p-6 sm:p-9"><Timeline items={items} /></main></div>;
}
