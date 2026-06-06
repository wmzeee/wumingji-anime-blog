"use client";

import type { ContentType } from "@/lib/content-types";

export const typeLabels: Record<"all" | ContentType, string> = {
  all: "全部", post: "文章", novel: "小说", chapter: "章节", character: "角色",
  world: "世界观", artwork: "图片", video: "视频", prompt: "提示词"
};

export function TypeFilter({
  value,
  onChange
}: {
  value: "all" | ContentType;
  onChange: (value: "all" | ContentType) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.entries(typeLabels).map(([type, label]) => (
        <button
          key={type}
          type="button"
          onClick={() => onChange(type as "all" | ContentType)}
          className={`rounded-sm border px-3 py-2 text-xs transition ${value === type ? "border-[color:var(--border-strong)] bg-[color:var(--accent-soft)] text-accent" : "border-archive text-muted hover:text-accent"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
