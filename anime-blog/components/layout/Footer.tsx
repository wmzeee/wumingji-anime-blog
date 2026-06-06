import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-archive py-8 text-sm text-muted">
      <div className="site-container flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <p>© 2026 {siteConfig.title} · All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link className="archive-link" href="/search">搜索</Link>
          <Link className="archive-link" href="/videos">视频</Link>
          <Link className="archive-link" href="/tags">标签</Link>
          <Link className="archive-link" href="/archive">归档</Link>
          <Link className="archive-link" href="/tools">工具</Link>
          <Link className="archive-link" href="/links">
            友链
          </Link>
          <Link className="archive-link" href="/about">
            免责声明
          </Link>
          <Link className="archive-link" href="/guestbook">
            留言板
          </Link>
          <Link className="archive-link" href="/secret">
            隐藏档案
          </Link>
        </div>
      </div>
    </footer>
  );
}
