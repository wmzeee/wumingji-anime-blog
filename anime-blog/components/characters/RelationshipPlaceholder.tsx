import { Network } from "lucide-react";

export function RelationshipPlaceholder() {
  return (
    <section className="archive-panel rounded-lg p-6">
      <div className="flex items-center gap-3">
        <Network className="text-accent" size={20} />
        <h2 className="font-display text-xl tracking-[0.08em]">关系网</h2>
      </div>
      <div className="mt-5 grid min-h-44 place-items-center rounded-md border border-dashed border-archive bg-[color:var(--surface-muted)] p-6 text-center">
        <div>
          <p className="text-sm">人物关系图谱接入位置</p>
          <p className="mt-2 text-xs leading-6 text-muted">
            后续可根据共同作品、阵营与事件自动生成关系节点。
          </p>
        </div>
      </div>
    </section>
  );
}
