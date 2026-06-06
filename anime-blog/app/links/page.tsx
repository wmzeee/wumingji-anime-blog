import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Link2 } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
export const metadata: Metadata = { title: "友链" };
const links = [{name:"雨夜文库",desc:"记录轻小说、阅读笔记与深夜灵感的个人空间。",url:"https://example.com"},{name:"箱庭观测站",desc:"角色设定与架空世界资料收集站。",url:"https://example.org"},{name:"像素终端",desc:"独立开发、AI 创作与视觉实验档案。",url:"https://example.net"}];
export default function LinksPage() { return <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32"><PageHeader title="世界线友链" code="LINKS" icon={Link2} description="通往其他个人空间的门。示例链接仅用于第一版版式展示。" /><main className="mt-6 grid gap-4 md:grid-cols-3">{links.map((item) => <Link key={item.name} href={item.url} target="_blank" rel="noreferrer" className="archive-panel rounded-lg p-6 hover:border-[color:var(--border-strong)]"><ExternalLink className="text-accent" size={20}/><h2 className="font-display mt-5 text-xl">{item.name}</h2><p className="mt-3 text-sm leading-7 text-muted">{item.desc}</p></Link>)}</main><section className="archive-panel mt-6 rounded-lg p-6 sm:p-8"><h2 className="font-display text-2xl">申请友链</h2><p className="mt-4 text-sm leading-7 text-muted">建议提供站点名称、简介、地址、头像和内容方向。联系入口开放后再接受真实申请。</p></section></div>; }
