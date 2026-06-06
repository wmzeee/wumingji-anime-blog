import type { Metadata } from "next";
import { BookHeart, Heart, Image, UserRound, Wrench, Globe2 } from "lucide-react";
import { FavoriteCard } from "@/components/favorites/FavoriteCard";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = { title: "私人收藏夹" };
const items = [
  { title: "雨夜与旧设定", description: "适合作为本站气质入口的一篇随笔。", href: "/posts/rainy-night-old-setting", type: "收藏文章", icon: BookHeart },
  { title: "无名姬 / 数据之影", description: "负责看守废稿与深夜页面的幻想档案管理员。", href: "/characters/night-assistant", type: "收藏角色", icon: UserRound },
  { title: "雨中神社 · 概念图", description: "旧世界入口的第一次视觉尝试。", href: "/artworks/rain-shrine", type: "收藏作品", icon: Image },
  { title: "幻想乡档案", description: "所有未完成世界线的中转档案库。", href: "/worlds/fantasy-archive", type: "收藏世界观", icon: Globe2 },
  { title: "创作工具箱", description: "提示词、分镜和设定模板入口。", href: "/tools", type: "收藏工具", icon: Wrench }
];
export default function FavoritesPage() {
  return <div className="site-container min-h-[80vh] pb-20 pt-28 sm:pt-32"><PageHeader title="私人收藏夹" code="FAVORITES" icon={Heart} description="暂时不需要账号的本地收藏展示。真正的点赞与收藏状态将在第二版接入。" /><main className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => <FavoriteCard key={item.title} {...item} />)}</main></div>;
}
