import { EyeOff, MessageSquareText, ShieldMinus } from "lucide-react";

export function PromptPanel({
  prompt,
  negativePrompt,
  isPublic
}: {
  prompt: string;
  negativePrompt: string;
  isPublic: boolean;
}) {
  if (!isPublic) {
    return (
      <section className="archive-panel rounded-lg p-6 sm:p-8">
        <EyeOff size={24} className="text-accent" />
        <h2 className="font-display mt-4 text-xl tracking-wider">提示词未公开</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          这份作品保留生成参数，但当前卷宗不公开具体提示词。
        </p>
      </section>
    );
  }

  return (
    <section className="archive-panel rounded-lg p-6 sm:p-8">
      <div className="grid gap-7 lg:grid-cols-2">
        <div>
          <h2 className="font-display flex items-center gap-2 text-xl tracking-wider">
            <MessageSquareText size={18} className="text-accent" />
            提示词
          </h2>
          <div className="prompt-block mt-4">{prompt}</div>
        </div>
        <div>
          <h2 className="font-display flex items-center gap-2 text-xl tracking-wider">
            <ShieldMinus size={18} className="text-accent" />
            负面词
          </h2>
          <div className="prompt-block mt-4">{negativePrompt}</div>
        </div>
      </div>
    </section>
  );
}
