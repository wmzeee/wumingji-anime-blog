import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export function ToolCard({ title, description, href, icon: Icon, available = false }: { title: string; description: string; href?: string; icon: LucideIcon; available?: boolean }) {
  const content = <><Icon className="text-accent" size={24} /><div><h2 className="font-display text-xl tracking-[0.05em]">{title}</h2><p className="mt-2 text-sm leading-7 text-muted">{description}</p><p className="mt-4 text-xs text-accent">{available ? "可查看模板" : "工具占位 · 第二版接入"}</p></div></>;
  return href ? <Link href={href} className="archive-panel grid grid-cols-[auto_1fr] gap-4 rounded-lg p-5 hover:border-[color:var(--border-strong)]">{content}</Link> : <article className="archive-panel grid grid-cols-[auto_1fr] gap-4 rounded-lg p-5">{content}</article>;
}
