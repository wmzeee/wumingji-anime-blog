import type {
  ArtworkSummary,
  NovelSummary,
  PostSummary
} from "@/lib/content-types";

export const siteConfig = {
  title: "无名の幻想乡",
  owner: "无名字额额额",
  subtitle:
    "这里存放着我的幻想、废稿和怪东西。以及一个普通人的异世界备份点。",
  launchDate: "2026-06-06"
};

export const navigation = [
  { href: "/", label: "首页" },
  { href: "/posts", label: "文章" },
  { href: "/novels", label: "小说" },
  { href: "/artworks", label: "AI 作品" },
  { href: "/characters", label: "角色" },
  { href: "/worlds", label: "世界观" },
  { href: "/projects", label: "项目" },
  { href: "/about", label: "关于" }
];

export const posts: PostSummary[] = [
  {
    slug: "rainy-night-old-setting",
    title: "雨夜与旧设定",
    excerpt:
      "整理旧世界观时留下的零散痕迹，以及那些本来准备永远沉在文件夹里的故事。",
    date: "2026-06-06",
    category: "随笔",
    tags: ["雨夜", "设定集", "废稿"],
    cover: "/images/rainy-shrine.png",
    readingTime: "6 分钟",
    wordCount: 1820,
    pinned: true
  },
  {
    slug: "night-outfit-notes",
    title: "关于「夜衣配色」的补充设定",
    excerpt: "一次低饱和角色服装实验，以及它如何影响人物的情绪轮廓。",
    date: "2026-06-03",
    category: "设定集",
    tags: ["角色设计", "配色"],
    cover: "/images/hero-mascot.png",
    readingTime: "4 分钟",
    wordCount: 1260
  },
  {
    slug: "site-migration-log-001",
    title: "站点重构与迁移日志",
    excerpt: "把散落在硬盘里的幻想，迁移进一个更像档案馆的地方。",
    date: "2026-06-01",
    category: "开发",
    tags: ["Next.js", "开发日志"],
    cover: "/images/archive-library.png",
    readingTime: "8 分钟",
    wordCount: 2460
  }
];

export const novels: NovelSummary[] = [
  {
    slug: "traveler-after-the-final-mist",
    title: "《终雾之后的旅人》",
    subtitle: "当世界被归档，旅人仍在寻找未被记录的结局。",
    synopsis:
      "一个在废弃世界线之间搬运记忆的旅人，偶然发现了不该存在的第十三份档案。",
    cover: "/images/after-mist-city.png",
    status: "连载中",
    latestChapter: "第十二章：无名的回响",
    chapters: 36,
    progress: 64
  },
  {
    slug: "caged-observer",
    title: "《箱庭观测者》",
    subtitle: "被观测的世界，也在悄悄凝视观测者。",
    synopsis: "短篇实验小说，记录一次失败的人工世界观测。",
    cover: "/images/archive-library.png",
    status: "已完结",
    latestChapter: "终章：玻璃之外",
    chapters: 8,
    progress: 100
  }
];

export const artworks: ArtworkSummary[] = [
  {
    slug: "rain-shrine",
    title: "雨中神社 · 概念图",
    description: "旧世界入口的第一次视觉尝试。",
    image: "/images/rainy-shrine.png",
    model: "Image Generation",
    date: "2026-06-06",
    tags: ["雨夜", "神社", "场景"]
  },
  {
    slug: "old-library-night",
    title: "旧图书馆 · 夜",
    description: "被遗忘的档案仍在等待读取。",
    image: "/images/archive-library.png",
    model: "Image Generation",
    date: "2026-06-05",
    tags: ["图书馆", "夜景", "档案"]
  },
  {
    slug: "after-mist-city",
    title: "终雾之后",
    description: "旅行者第一次看见归档城。",
    image: "/images/after-mist-city.png",
    model: "Image Generation",
    date: "2026-06-04",
    tags: ["城市", "小说", "世界观"]
  }
];

export const characters = [
  {
    slug: "night-assistant",
    name: "无名姬",
    role: "数据之影 / 幻想档案管理员",
    quote: "废稿也是档案，不许随便删。",
    image: "/images/mascot/wumingji-dark-generated.webp",
    accent: "冷淡"
  },
  {
    slug: "fujimori-kiriya",
    name: "藤原 雾弥",
    role: "世界线观测员",
    quote: "我只是把没有发生的事记下来。",
    image: "/images/after-mist-city.png",
    accent: "观测"
  },
  {
    slug: "shirogane-nemuri",
    name: "白石 眠",
    role: "失落档案回收者",
    quote: "名字忘了，路还记得。",
    image: "/images/rainy-shrine.png",
    accent: "回收"
  }
];

export const worlds = [
  { name: "神代遗迹", note: "古老神明留下的残迹。" },
  { name: "中央庭园", note: "每条世界线都会经过的中转站。" },
  { name: "边境之地", note: "记忆与现实的交界。" },
  { name: "深渊回廊", note: "被删除设定的最终去处。" },
  { name: "异界门廊", note: "通向未命名世界的入口。" }
];

export const mascotLines = [
  "又来翻这些奇怪的设定了？",
  "废稿也是档案，不许随便删。",
  "今天也要把幻想存起来吗？",
  "这里不是博客，是你的异世界备份点。",
  "别乱点，那里还没写完。"
];
