"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useState } from "react";
import { List, X } from "lucide-react";
import { ChapterSidebar } from "@/components/novels/ChapterSidebar";
import { FontSizeControl } from "@/components/novels/FontSizeControl";
import {
  ReadingModeToggle,
  type ReadingMode
} from "@/components/novels/ReadingModeToggle";
import { ReadingProgress } from "@/components/novels/ReadingProgress";
import type { ChapterVolume } from "@/lib/content";

const FONT_SIZE_KEY = "archive-reader-font-size";
const READING_MODE_KEY = "archive-reader-mode";

export function ChapterReader({
  novelSlug,
  currentSlug,
  volumes,
  children
}: {
  novelSlug: string;
  currentSlug: string;
  volumes: ChapterVolume[];
  children: ReactNode;
}) {
  const [fontSize, setFontSize] = useState(18);
  const [mode, setMode] = useState<ReadingMode>("night");
  const [directoryOpen, setDirectoryOpen] = useState(false);

  useEffect(() => {
    const savedFontSize = Number(localStorage.getItem(FONT_SIZE_KEY));
    const savedMode = localStorage.getItem(READING_MODE_KEY);

    if (savedFontSize >= 16 && savedFontSize <= 24) {
      setFontSize(savedFontSize);
    }
    if (savedMode === "night" || savedMode === "paper") {
      setMode(savedMode);
    }
  }, []);

  function updateFontSize(value: number) {
    setFontSize(value);
    localStorage.setItem(FONT_SIZE_KEY, String(value));
  }

  function updateMode(value: ReadingMode) {
    setMode(value);
    localStorage.setItem(READING_MODE_KEY, value);
  }

  return (
    <div
      className="chapter-reader"
      data-reading-mode={mode}
    >
      <ReadingProgress />
      <div className="reader-toolbar mb-5 flex flex-wrap items-center justify-between gap-3 p-3">
        <button
          type="button"
          className="flex h-9 items-center gap-2 rounded-md border border-archive px-3 text-xs text-muted lg:hidden"
          onClick={() => setDirectoryOpen(true)}
          aria-label="打开章节目录"
        >
          <List size={15} />
          章节目录
        </button>
        <p className="hidden text-xs tracking-[0.18em] text-muted lg:block">
          READER / LOCAL ARCHIVE
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <ReadingModeToggle mode={mode} onChange={updateMode} />
          <FontSizeControl value={fontSize} onChange={updateFontSize} />
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
        <div className="hidden lg:block">
          <ChapterSidebar
            novelSlug={novelSlug}
            volumes={volumes}
            currentSlug={currentSlug}
          />
        </div>
        <div
          className="chapter-reader-content min-w-0"
          style={{ fontSize: `${fontSize}px` } as CSSProperties}
        >
          {children}
        </div>
      </div>

      {directoryOpen ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-[75] bg-black/65"
            onClick={() => setDirectoryOpen(false)}
            aria-label="关闭章节目录遮罩"
          >
            <X className="sr-only" />
          </button>
          <ChapterSidebar
            novelSlug={novelSlug}
            volumes={volumes}
            currentSlug={currentSlug}
            mobile
            onClose={() => setDirectoryOpen(false)}
          />
        </>
      ) : null}
    </div>
  );
}
