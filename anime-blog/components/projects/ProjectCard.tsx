import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TagBadge } from "@/components/ui/TagBadge";

export type ProjectItem = { title: string; description: string; status: string; tags: string[]; href: string; updatedAt: string; progress: number };

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="archive-panel rounded-lg p-6">
      <div className="flex items-start justify-between gap-4">
        <div><StatusBadge>{project.status}</StatusBadge><h2 className="font-display mt-4 text-2xl tracking-[0.06em]">{project.title}</h2></div>
        <Link href={project.href} aria-label={`打开${project.title}`}><ArrowUpRight className="text-muted hover:text-accent" /></Link>
      </div>
      <p className="mt-4 min-h-14 text-sm leading-7 text-muted">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <TagBadge key={tag}>{`#${tag}`}</TagBadge>)}</div>
      <div className="mt-6">
        <div className="flex justify-between text-xs text-muted"><span>最近更新 {project.updatedAt}</span><span>{project.progress}%</span></div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[color:var(--surface-muted)]"><div className="h-full bg-[color:var(--accent)]" style={{ width: `${project.progress}%` }} /></div>
      </div>
    </article>
  );
}
