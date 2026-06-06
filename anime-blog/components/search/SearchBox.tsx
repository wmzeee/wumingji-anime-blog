"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { ContentType, SearchDocument } from "@/lib/content-types";
import { EmptyState } from "@/components/shared/EmptyState";
import { SearchResultCard } from "./SearchResultCard";
import { TypeFilter } from "./TypeFilter";

export function SearchBox({ index }: { index: SearchDocument[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<"all" | ContentType>("all");
  const [tag, setTag] = useState("all");
  const deferredQuery = useDeferredValue(query.trim().toLocaleLowerCase());
  const tags = useMemo(() => [...new Set(index.flatMap((item) => item.tags))].sort((a, b) => a.localeCompare(b, "zh-CN")), [index]);

  const results = useMemo(() => index.filter((item) => {
    if (type !== "all" && item.type !== type) return false;
    if (tag !== "all" && !item.tags.includes(tag)) return false;
    if (!deferredQuery) return true;
    const haystack = [item.title, item.description, item.content, ...item.tags, ...item.categories, ...item.keywords].join(" ").toLocaleLowerCase();
    return haystack.includes(deferredQuery);
  }), [deferredQuery, index, tag, type]);

  return (
    <div className="mt-6">
      <section className="archive-panel rounded-lg p-5 sm:p-6">
        <label className="flex items-center gap-3 rounded-md border border-archive bg-[color:var(--surface-muted)] px-4">
          <Search className="text-accent" size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索文章、小说、角色、世界观和作品……" className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-muted" />
        </label>
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <TypeFilter value={type} onChange={setType} />
          <select value={tag} onChange={(event) => setTag(event.target.value)} className="rounded-sm border border-archive bg-[color:var(--surface)] px-3 py-2 text-xs text-muted outline-none">
            <option value="all">全部标签</option>
            {tags.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </section>
      <p className="my-5 text-sm text-muted">找到 {results.length} 条档案</p>
      {results.length ? <div className="grid gap-4 lg:grid-cols-2">{results.map((item) => <SearchResultCard key={item.id} item={item} />)}</div> : <EmptyState title="搜索结果落入了空白世界线" />}
    </div>
  );
}
