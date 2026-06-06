import type { LucideIcon } from "lucide-react";

export function PageHeader({
  title,
  description,
  code,
  icon: Icon,
  meta
}: {
  title: string;
  description: string;
  code: string;
  icon: LucideIcon;
  meta?: string;
}) {
  return (
    <header className="archive-panel page-header p-6 sm:p-9 lg:p-12">
      <Icon className="text-accent" size={32} />
      <p className="mt-5 text-xs tracking-[0.2em] text-muted">ARCHIVE / {code}</p>
      <h1 className="font-display mt-3 text-4xl tracking-[0.1em] sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-3xl leading-8 text-muted">{description}</p>
      {meta ? <p className="mt-7 text-sm text-accent">{meta}</p> : null}
    </header>
  );
}
