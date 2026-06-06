import { FileQuestion } from "lucide-react";

export function EmptyState({
  title = "没有找到对应档案",
  description = "也许它还没有被写下来，或者已经被某条世界线回收。"
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="archive-panel grid min-h-64 place-items-center rounded-lg p-8 text-center">
      <div>
        <FileQuestion className="mx-auto text-accent" size={36} />
        <h2 className="font-display mt-4 text-xl tracking-[0.08em]">{title}</h2>
        <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
      </div>
    </div>
  );
}
