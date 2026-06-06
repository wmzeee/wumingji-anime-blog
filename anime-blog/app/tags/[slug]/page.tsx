import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Tag } from "lucide-react";
import { notFound } from "next/navigation";
import { SearchResultCard } from "@/components/search/SearchResultCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { buildSearchIndex, getTagDefinitions } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const definitions = getTagDefinitions();
  const used = [...new Set(buildSearchIndex().flatMap((item) => item.tags))];
  return [...definitions.map((tag) => tag.slug), ...used].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = decodeURIComponent((await params).slug);
  const definition = getTagDefinitions().find(
    (tag) => tag.slug === slug || tag.label === slug || tag.aliases.includes(slug)
  );
  return {
    title: `标签：${definition?.label ?? slug}`,
    alternates: {
      canonical: `/tags/${encodeURIComponent(definition?.slug ?? slug)}`
    }
  };
}

export default async function TagPage({ params }: Props) {
  const slug = decodeURIComponent((await params).slug);
  const definition = getTagDefinitions().find((tag) => tag.slug === slug || tag.label === slug || tag.aliases.includes(slug));
  const label = definition?.label ?? slug;
  const aliases = new Set([label, slug, ...(definition?.aliases ?? [])]);
  const items = buildSearchIndex().filter((item) => item.tags.some((tag) => aliases.has(tag)));
  if (!definition && items.length === 0) notFound();
  const groups = [...new Set(items.map((item) => item.type))];

  return (
    <div className="site-container min-h-[80vh] pb-20 pt-24 sm:pt-28">
      <Link href="/tags" className="mb-5 inline-flex items-center gap-2 text-sm text-muted hover:text-accent"><ArrowLeft size={15} /> 返回标签列表</Link>
      <header className="archive-panel rounded-lg p-6 sm:p-9">
        <Tag className="text-accent" />
        <h1 className="font-display mt-4 text-4xl tracking-[0.08em]">#{label}</h1>
        <p className="mt-4 max-w-2xl leading-8 text-muted">{definition?.description ?? "这是内容中自然形成的临时属性标签。"}</p>
        <p className="mt-5 text-sm text-accent">{items.length} 条关联档案</p>
      </header>
      <main className="mt-6 space-y-8">
        {groups.map((group) => <section key={group}><h2 className="font-display mb-4 text-xl tracking-[0.08em]">{group.toUpperCase()}</h2><div className="grid gap-4 lg:grid-cols-2">{items.filter((item) => item.type === group).map((item) => <SearchResultCard key={item.id} item={item} />)}</div></section>)}
        {!items.length ? <EmptyState /> : null}
      </main>
    </div>
  );
}
