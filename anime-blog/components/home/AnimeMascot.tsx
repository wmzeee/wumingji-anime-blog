"use client";

import { ChevronDown, Database, MessageCircleMore, RefreshCw, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const wumingjiLines = [
  "又来翻这些奇怪的设定了？",
  "废稿也是档案，不许随便删。",
  "今天也要把幻想存起来吗？",
  "这里不是博客，是你的异世界备份点。",
  "别乱点，那里还没写完。"
];

export function AnimeMascot({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const [lineIndex, setLineIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  function nextLine() {
    setLineIndex((current) => (current + 1) % wumingjiLines.length);
  }

  if (compact) {
    if (pathname === "/") {
      return null;
    }

    return (
      <aside className={`mascot-assistant ${expanded ? "is-expanded" : ""}`}>
        {expanded ? (
          <div className="mascot-assistant-panel archive-panel">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="mascot-avatar">
                  <Database size={18} />
                </span>
                <span>
                  <span className="block text-xs tracking-[0.14em]">无名姬</span>
                  <span className="block text-[9px] tracking-[0.16em] text-accent">
                    数据之影 / ONLINE
                  </span>
                </span>
              </div>
              <button
                type="button"
                className="mascot-icon-button"
                onClick={() => setExpanded(false)}
                aria-label="收起无名姬助手"
              >
                <X size={14} />
              </button>
            </div>
            <p className="mt-3 text-xs leading-6 text-muted">
              {wumingjiLines[lineIndex]}
            </p>
            <button type="button" className="mascot-next-line" onClick={nextLine}>
              <RefreshCw size={12} />
              换一句
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="mascot-assistant-trigger archive-panel"
            onClick={() => setExpanded(true)}
            aria-label="展开无名姬助手"
          >
            <Database size={17} />
            <span>无名姬</span>
            <ChevronDown size={13} className="-rotate-90" />
          </button>
        )}
      </aside>
    );
  }

  return (
    <div className="hero-mascot-dialogue archive-panel">
      <div className="flex items-center gap-2 text-[10px] tracking-[0.16em] text-accent">
        <MessageCircleMore size={12} />
        无名姬 / 数据之影
      </div>
      <p className="font-display mt-2 text-sm leading-7">{wumingjiLines[lineIndex]}</p>
      <button type="button" className="mascot-next-line" onClick={nextLine}>
        <RefreshCw size={12} />
        换一句
      </button>
    </div>
  );
}
