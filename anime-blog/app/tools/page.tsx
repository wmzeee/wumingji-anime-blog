import type { Metadata } from "next";
import { Braces, Clapperboard, FileText, Image, Ruler, Sparkles, UserRound, Wand2, Wrench } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { ToolCard } from "@/components/tools/ToolCard";
import { getPrompts } from "@/lib/content";

export const metadata: Metadata = { title: "创作工具箱" };
const placeholders = [
  { title: "字数统计", description: "粘贴正文并统计中英文字符、段落与预计阅读时间。", icon: Ruler },
  { title: "Markdown 转换", description: "把纯文本整理为本站可使用的 Markdown 草稿。", icon: Braces },
  { title: "图片素材整理", description: "根据项目、角色和生成日期整理本地素材。", icon: Image }
];
export default function ToolsPage() {
  const prompts = getPrompts();
  const icons = [Sparkles, Clapperboard, UserRound, FileText];
  return <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32"><PageHeader title="创作工具箱" code="TOOLS" icon={Wrench} description="用于提示词、分镜、角色和世界观整理的私人工作台。第一版提供模板阅读和工具入口占位。" /><main className="mt-6 grid gap-4 md:grid-cols-2">{prompts.map((prompt, index) => <ToolCard key={prompt.data.slug} title={prompt.data.title} description={prompt.data.description} icon={icons[index % icons.length] ?? Wand2} href={`/tools/prompts/${prompt.data.slug}`} available />)}{placeholders.map((tool) => <ToolCard key={tool.title} {...tool} />)}</main></div>;
}
