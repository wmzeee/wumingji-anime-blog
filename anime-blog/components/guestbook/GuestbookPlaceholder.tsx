import { Send } from "lucide-react";

const messages = [
  { name: "路过的观测员", text: "雨夜主题很适合慢慢翻设定，先留一个脚印。", date: "2026-06-06" },
  { name: "无名旅人", text: "希望归档城的故事不要真的被世界线删除。", date: "2026-06-05" },
  { name: "深夜读者", text: "看板娘说不许删废稿，所以我来监督一下。", date: "2026-06-04" }
];

export function GuestbookPlaceholder() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <section className="archive-panel rounded-lg p-6 sm:p-8">
        <h2 className="font-display text-2xl tracking-[0.08em]">现有留言样本</h2>
        <div className="mt-5 divide-y divide-[color:var(--border)]">
          {messages.map((message) => <article key={`${message.name}-${message.date}`} className="py-5"><div className="flex justify-between gap-4"><strong className="text-sm">{message.name}</strong><time className="text-xs text-muted">{message.date}</time></div><p className="mt-3 text-sm leading-7 text-muted">{message.text}</p></article>)}
        </div>
      </section>
      <section className="archive-panel rounded-lg p-6 sm:p-8">
        <h2 className="font-display text-2xl tracking-[0.08em]">留下记录</h2>
        <div className="mt-5 space-y-4">
          <input disabled placeholder="昵称" className="w-full rounded-md border border-archive bg-[color:var(--surface-muted)] px-4 py-3 text-sm" />
          <textarea disabled placeholder="想在这条世界线留下什么？" rows={6} className="w-full resize-none rounded-md border border-archive bg-[color:var(--surface-muted)] px-4 py-3 text-sm" />
          <button disabled className="flex w-full items-center justify-center gap-2 rounded-md border border-archive bg-[color:var(--accent-soft)] px-4 py-3 text-sm text-accent opacity-75"><Send size={16} /> 功能施工中</button>
        </div>
        <p className="mt-4 text-xs leading-6 text-muted">第一版不保存输入，也不会向任何服务器发送内容。</p>
      </section>
    </div>
  );
}
