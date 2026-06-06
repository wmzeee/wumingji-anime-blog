import { ListTree } from "lucide-react";
import type { PostHeading } from "@/lib/content";

export function TableOfContents({ headings }: { headings: PostHeading[] }) {
  return (
    <nav className="archive-panel rounded-lg p-5" aria-label="文章目录">
      <div className="flex items-center gap-2">
        <ListTree size={17} className="text-accent" />
        <h2 className="font-display tracking-wider">文章目录</h2>
      </div>
      <div className="thin-divider my-4" />
      {headings.length > 0 ? (
        <ol className="space-y-2 text-sm">
          {headings.map((heading) => (
            <li key={`${heading.level}-${heading.id}`}>
              <a
                href={`#${heading.id}`}
                className={`archive-link block text-muted ${
                  heading.level === 3 ? "pl-4 text-xs" : ""
                }`}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-sm leading-7 text-muted">
          这份档案没有分节。安静地读下去就好。
        </p>
      )}
    </nav>
  );
}
