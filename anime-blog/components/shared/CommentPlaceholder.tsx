import { MessageSquareText } from "lucide-react";

export function CommentPlaceholder() {
  return (
    <section className="archive-panel rounded-lg p-6 sm:p-8">
      <h2 className="flex items-center gap-3 font-display text-xl tracking-[0.08em]"><MessageSquareText className="text-accent" /> 评论区</h2>
      <div className="mt-5 rounded-md border border-dashed border-archive bg-[color:var(--surface-muted)] p-6 text-center">
        <p>评论功能将在第二版开放</p>
        <p className="mt-2 text-sm text-muted">这里会保留给读者讨论、章节吐槽和世界线考据。</p>
      </div>
    </section>
  );
}
