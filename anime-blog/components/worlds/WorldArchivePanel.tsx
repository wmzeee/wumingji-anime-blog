import { Box, Map, ScrollText } from "lucide-react";

export function WorldArchivePanel({
  places,
  clues
}: {
  places: string[];
  clues: string[];
}) {
  return (
    <section className="archive-panel rounded-lg p-6">
      <h2 className="flex items-center gap-3 font-display text-xl tracking-[0.08em]">
        <ScrollText className="text-accent" size={20} /> 异世界资料索引
      </h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 text-sm text-accent"><Map size={15} /> 地名与组织</p>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-muted">
            {(places.length ? places : ["地点档案仍在回收中"]).map((item) => <li key={item}>· {item}</li>)}
          </ul>
        </div>
        <div>
          <p className="flex items-center gap-2 text-sm text-accent"><Box size={15} /> 道具与伏笔表</p>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-muted">
            {(clues.length ? clues : ["未命名道具", "尚未回收的伏笔"]).map((item) => <li key={item}>· {item}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
