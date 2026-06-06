import { PostBody } from "@/components/posts/PostBody";
import type { MarkdownSection } from "@/lib/content";

export function CharacterDetail({ sections }: { sections: MarkdownSection[] }) {
  return (
    <div className="space-y-5">
      {sections.map((section) => (
        <section key={section.title} className="archive-panel rounded-lg p-6 sm:p-8">
          <h2 className="font-display text-2xl tracking-[0.08em]">{section.title}</h2>
          <div className="mt-5">
            <PostBody source={section.body} />
          </div>
        </section>
      ))}
    </div>
  );
}
