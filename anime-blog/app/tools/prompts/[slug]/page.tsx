import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { PostBody } from "@/components/posts/PostBody";
import { TagBadge } from "@/components/ui/TagBadge";
import { getPromptBySlug, getPrompts } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return getPrompts().map((item) => ({ slug: item.data.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const prompt = getPromptBySlug((await params).slug);
  return prompt
    ? {
        title: prompt.data.title,
        description: prompt.data.description,
        alternates: {
          canonical: `/tools/prompts/${prompt.data.slug}`
        }
      }
    : { title: "提示词模板不存在" };
}
export default async function PromptPage({ params }: Props) {
  const prompt = getPromptBySlug((await params).slug);
  if (!prompt) notFound();
  return <div className="site-container min-h-[80vh] pb-20 pt-24 sm:pt-28"><Link href="/tools" className="mb-5 inline-flex items-center gap-2 text-sm text-muted hover:text-accent"><ArrowLeft size={15} /> 返回工具箱</Link><article className="archive-panel mx-auto max-w-4xl rounded-lg p-6 sm:p-10"><p className="text-xs tracking-[0.18em] text-accent">{prompt.data.category} / {prompt.data.target}</p><h1 className="font-display mt-4 text-3xl tracking-[0.08em] sm:text-5xl">{prompt.data.title}</h1><p className="mt-5 leading-8 text-muted">{prompt.data.description}</p><div className="mt-6 flex flex-wrap gap-2">{prompt.data.tags.map((tag) => <TagBadge key={tag} href={`/tags/${encodeURIComponent(tag)}`}>{`#${tag}`}</TagBadge>)}</div><div className="mt-8 border-t border-archive pt-7"><PostBody source={prompt.content} /></div></article></div>;
}
