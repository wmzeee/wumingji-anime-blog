import { CalendarClock, MessageCircle, Sparkles } from "lucide-react";
import type { CharacterFrontmatter } from "@/lib/content-types";

export function CharacterProfilePanel({
  character
}: {
  character: CharacterFrontmatter;
}) {
  return (
    <section className="archive-panel rounded-lg p-6">
      <h2 className="font-display text-xl tracking-[0.08em]">角色档案</h2>
      <dl className="mt-5 space-y-4 text-sm">
        <div>
          <dt className="text-muted">别名 / 呼称</dt>
          <dd className="mt-1">{character.aliases.join("、") || "无记录"}</dd>
        </div>
        <div>
          <dt className="text-muted">身份</dt>
          <dd className="mt-1">{character.identity}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 text-muted">
            <MessageCircle size={14} /> 代表印象
          </dt>
          <dd className="mt-1 leading-7">{character.description}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 text-muted">
            <CalendarClock size={14} /> 设定更新时间
          </dt>
          <dd className="mt-1">{character.updatedAt}</dd>
        </div>
      </dl>
      <div className="mt-6 border-t border-archive pt-5">
        <p className="flex items-center gap-2 text-xs tracking-[0.16em] text-accent">
          <Sparkles size={14} /> AI GENERATION PROMPT
        </p>
        <p className="prompt-block mt-3">{character.prompt}</p>
      </div>
    </section>
  );
}
