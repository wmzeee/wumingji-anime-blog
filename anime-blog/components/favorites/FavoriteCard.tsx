import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export function FavoriteCard({ title, description, href, type, icon: Icon }: { title: string; description: string; href: string; type: string; icon: LucideIcon }) {
  return (
    <Link href={href} className="archive-panel rounded-lg p-5 hover:border-[color:var(--border-strong)]">
      <Icon className="text-accent" size={22} />
      <p className="mt-4 text-xs text-accent">{type}</p>
      <h2 className="font-display mt-2 text-xl tracking-[0.05em]">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
    </Link>
  );
}
