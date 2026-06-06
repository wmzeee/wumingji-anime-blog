import { MapPin } from "lucide-react";

export function WorldCard({ name, note }: { name: string; note: string }) {
  return (
    <div className="group flex items-start gap-3">
      <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full border border-[color:var(--border-strong)] bg-[color:var(--accent-soft)] text-accent">
        <MapPin size={13} />
      </span>
      <div>
        <h3 className="font-display tracking-wider group-hover:text-[color:var(--accent)]">
          {name}
        </h3>
        <p className="mt-1 text-xs leading-5 text-muted">{note}</p>
      </div>
    </div>
  );
}
