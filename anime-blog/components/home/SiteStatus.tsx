"use client";

import { CloudMoon, Eye, Quote, Timer } from "lucide-react";
import { useEffect, useState } from "react";

const launch = new Date("2026-06-06T00:00:00+08:00").getTime();

function getElapsed() {
  const seconds = Math.max(0, Math.floor((Date.now() - launch) / 1000));
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${days} 天 ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function SiteStatus() {
  const [elapsed, setElapsed] = useState("0 天 00:00");

  useEffect(() => {
    setElapsed(getElapsed());
    const timer = window.setInterval(() => setElapsed(getElapsed()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const items = [
    { icon: Timer, label: "运行时间", value: elapsed, note: "自 2026-06-06" },
    { icon: Eye, label: "访问统计", value: "86,173", note: "总访问次数 · 占位" },
    { icon: CloudMoon, label: "今日心情", value: "有点累，但还会继续写。", note: "晴一阵，雨一阵" }
  ];

  return (
    <section className="archive-panel mb-8 grid overflow-hidden rounded-lg md:grid-cols-[1fr_1fr_1.2fr_1.5fr]">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="border-b border-archive p-5 md:border-b-0 md:border-r">
            <div className="flex items-center gap-2 text-xs tracking-widest text-muted">
              <Icon size={15} className="text-accent" />
              {item.label}
            </div>
            <p className="font-display mt-2 text-lg">{item.value}</p>
            <p className="mt-1 text-[10px] text-muted">{item.note}</p>
          </div>
        );
      })}
      <div className="flex items-center gap-4 p-5">
        <Quote size={28} className="shrink-0 text-accent" />
        <blockquote className="font-display text-lg leading-8">
          废稿也是档案，
          <br />
          不许随便删。
          <footer className="mt-2 text-right text-xs text-muted">—— 无名字额额额</footer>
        </blockquote>
      </div>
    </section>
  );
}
