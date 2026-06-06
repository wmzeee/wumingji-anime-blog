import { Flag } from "lucide-react";

export function FactionList({ factions }: { factions: string[] }) {
  return (
    <section className="archive-panel rounded-lg p-6">
      <h2 className="flex items-center gap-3 font-display text-xl tracking-[0.08em]">
        <Flag className="text-accent" size={20} /> 主要势力
      </h2>
      <ul className="mt-5 space-y-3">
        {factions.map((faction, index) => (
          <li key={faction} className="flex gap-3 border-b border-archive pb-3 text-sm last:border-0">
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
            <span>{faction}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
