"use client";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <div className="site-container grid min-h-[78vh] place-items-center py-28"><section className="archive-panel max-w-xl rounded-lg p-8 text-center"><AlertTriangle className="mx-auto text-accent" size={40} /><h1 className="font-display mt-5 text-3xl tracking-[0.08em]">档案读取异常</h1><p className="mt-4 leading-7 text-muted">这条世界线暂时无法解析。可以重新尝试读取。</p><button type="button" onClick={reset} className="mt-7 inline-flex items-center gap-2 rounded-md border border-archive px-4 py-2 text-accent"><RotateCcw size={16} /> 重新读取</button></section></div>;
}
