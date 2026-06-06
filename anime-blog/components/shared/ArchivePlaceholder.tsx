import Link from "next/link";
import { ArrowLeft, Database, FolderArchive } from "lucide-react";

export function ArchivePlaceholder({
  title,
  description,
  code,
  footerNote = "详细内容将在后续阶段接入本地 Markdown / JSON 数据。"
}: {
  title: string;
  description: string;
  code: string;
  footerNote?: string;
}) {
  return (
    <div className="site-container min-h-[78vh] pb-20 pt-32">
      <section className="archive-panel mx-auto max-w-4xl overflow-hidden rounded-lg">
        <div className="border-b border-archive p-6 sm:p-9">
          <div className="mb-8 flex items-center justify-between gap-4 text-xs tracking-[0.2em] text-muted">
            <span className="flex items-center gap-2">
              <Database size={15} className="text-accent" />
              ARCHIVE / {code}
            </span>
            <span>第一阶段路由已建立</span>
          </div>
          <FolderArchive size={38} className="mb-5 text-accent" />
          <h1 className="font-display text-3xl tracking-[0.1em] sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl leading-8 text-muted">{description}</p>
        </div>
        <div className="flex flex-col justify-between gap-4 bg-[color:var(--surface-muted)] px-6 py-5 text-sm sm:flex-row sm:items-center sm:px-9">
          <span className="text-muted">{footerNote}</span>
          <Link
            href="/"
            className="flex items-center gap-2 text-accent hover:underline"
          >
            <ArrowLeft size={15} />
            返回首页
          </Link>
        </div>
      </section>
    </div>
  );
}
