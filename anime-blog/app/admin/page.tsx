import type { Metadata } from "next";
import { BookOpen, Globe2, Images, Settings, Tags, UserRound, Video, Wand2 } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
export const metadata: Metadata = { title: "幻想乡管理室" };
const entries = [[BookOpen,"文章管理"],[Wand2,"小说管理"],[UserRound,"角色管理"],[Globe2,"世界观管理"],[Images,"AI 图片作品管理"],[Video,"AI 视频作品管理"],[Tags,"标签管理"],[Settings,"站点设置"]] as const;
export default function AdminPage(){return <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32"><PageHeader title="幻想乡管理室" code="ADMIN" icon={Settings} description="后台结构预览。所有编辑、保存、登录和权限功能将在第二版开发。" meta="只读占位模式 · 不会修改本地内容"/><main className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{entries.map(([Icon,title])=><button disabled key={title} className="archive-panel p-6 text-left opacity-75"><Icon className="text-accent"/><h2 className="font-display mt-5 text-lg">{title}</h2><p className="mt-3 text-xs text-muted">后台功能将在第二版开发</p></button>)}</main></div>}
