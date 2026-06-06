import type { Metadata } from "next";
import { FolderKanban } from "lucide-react";
import { ProjectCard, type ProjectItem } from "@/components/projects/ProjectCard";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = { title: "长期项目" };
const projects: ProjectItem[] = [
  { title: "冒充侠客后，我搅动天下风云", description: "武侠长篇小说整理与连载工程。", status: "连载中", tags: ["小说", "武侠"], href: "/novels/impersonated-hero-stirs-the-world", updatedAt: "2026-06-06", progress: 38 },
  { title: "终雾计划", description: "围绕归档城展开的小说、角色图与概念短片项目。", status: "制作中", tags: ["AI视频", "世界观"], href: "/videos/archive-city-night-walk", updatedAt: "2026-06-06", progress: 46 },
  { title: "无名姬角色设计", description: "看板娘立绘、服装差分、台词和 Live2D 前置设定。", status: "设定中", tags: ["角色设计", "看板娘"], href: "/characters/night-assistant", updatedAt: "2026-06-06", progress: 60 },
  { title: "幻想乡档案库", description: "未完成世界线与废稿的长期归档计划。", status: "长期维护", tags: ["世界观", "档案馆"], href: "/worlds/fantasy-archive", updatedAt: "2026-06-06", progress: 52 },
  { title: "个人博客开发", description: "Next.js 本地内容驱动的二次元个人站。", status: "开发中", tags: ["Next.js", "博客"], href: "/posts/site-migration-log-001", updatedAt: "2026-06-06", progress: 78 }
];
export default function ProjectsPage() {
  return <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32"><PageHeader title="长期项目" code="PROJECTS" icon={FolderKanban} description="不是所有幻想都适合一次写完。这里记录那些会持续生长、反复推翻又重新建立的项目。" meta={`${projects.length} 个项目正在归档`} /><main className="mt-6 grid gap-5 lg:grid-cols-2">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</main></div>;
}
