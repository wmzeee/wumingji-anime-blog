import { WandSparkles } from "lucide-react";

export function PowerSystemBlock({ text }: { text: string }) {
  return (
    <section className="archive-panel rounded-lg p-6">
      <h2 className="flex items-center gap-3 font-display text-xl tracking-[0.08em]">
        <WandSparkles className="text-accent" size={20} /> 力量体系 / 术法与技能
      </h2>
      <p className="mt-5 whitespace-pre-line text-sm leading-8 text-muted">
        {text || "该世界尚未建立稳定的力量体系记录。"}
      </p>
    </section>
  );
}
