import type { Metadata } from "next";
import { Music2 } from "lucide-react";
import { MusicPlayerPlaceholder } from "@/components/music/MusicPlayerPlaceholder";
import { PageHeader } from "@/components/shared/PageHeader";
export const metadata: Metadata = { title: "深夜歌单" };
export default function MusicPage() { return <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32"><PageHeader title="深夜歌单" code="MUSIC" icon={Music2} description="给阅读、写作和整理废稿准备的氛围入口。第一版不直接放置未经授权音乐。" /><main className="mt-6"><MusicPlayerPlaceholder /><section className="archive-panel mt-6 rounded-lg p-6"><h2 className="font-display text-2xl">歌单占位</h2><div className="mt-5 divide-y divide-[color:var(--border)]">{["雨窗与键盘声","凌晨便利店环境音","归档城列车远鸣"].map((item,index)=><div key={item} className="flex justify-between py-4 text-sm"><span>{String(index+1).padStart(2,"0")} · {item}</span><span className="text-muted">未绑定</span></div>)}</div></section></main></div>; }
