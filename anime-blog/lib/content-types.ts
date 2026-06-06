export const contentTypes = [
  "post",
  "novel",
  "chapter",
  "character",
  "world",
  "artwork",
  "video",
  "prompt"
] as const;

export type ContentType = (typeof contentTypes)[number];

export type PostCategory =
  | "日常"
  | "小说"
  | "AI 绘图提示词"
  | "AI 视频分镜"
  | "动漫分析"
  | "技术教程"
  | "随笔吐槽"
  | "作品发布"
  | "设定集"
  | "书影音记录"
  | "开发日志";

export type PostFrontmatter = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  updatedAt?: string;
  author: string;
  category: PostCategory;
  tags: string[];
  cover: string;
  pinned?: boolean;
  draft?: boolean;
};

export type NovelFrontmatter = {
  kind: "novel";
  slug: string;
  title: string;
  subtitle: string;
  synopsis: string;
  author: string;
  cover: string;
  status: "筹备中" | "连载中" | "暂停" | "已完结";
  date: string;
  updatedAt: string;
  tags: string[];
  project: string;
  characterSlugs: string[];
  worldSlugs: string[];
};

export type ChapterFrontmatter = {
  kind: "chapter";
  slug: string;
  novelSlug: string;
  title: string;
  summary: string;
  volume: string;
  order: number;
  date: string;
  tags: string[];
};

export type CharacterFrontmatter = {
  slug: string;
  name: string;
  aliases: string[];
  identity: string;
  description: string;
  avatar: string;
  updatedAt: string;
  tags: string[];
  works: string[];
  worldSlugs: string[];
  prompt: string;
};

export type WorldFrontmatter = {
  slug: string;
  name: string;
  type: string;
  description: string;
  cover: string;
  updatedAt: string;
  tags: string[];
  factions: string[];
  characterSlugs: string[];
};

export type PromptFrontmatter = {
  slug: string;
  title: string;
  description: string;
  category: "场景" | "角色" | "视频分镜" | "写作";
  target: string;
  date: string;
  tags: string[];
  isPublic: boolean;
};

export type ArtworkRecord = {
  slug: string;
  title: string;
  description: string;
  image: string;
  model: string;
  prompt: string;
  negativePrompt: string;
  date: string;
  tags: string[];
  project: string;
  characterSlugs: string[];
  worldSlugs: string[];
  isPromptPublic: boolean;
};

export type StoryboardShot = {
  shot: number;
  duration: string;
  framing: string;
  description: string;
  dialogue?: string;
};

export type VideoRecord = {
  slug: string;
  title: string;
  description: string;
  cover: string;
  video?: string;
  platform: string;
  prompt: string;
  bgm: string;
  dialogue: string[];
  storyboard: StoryboardShot[];
  process: string[];
  date: string;
  tags: string[];
  project: string;
  characterSlugs?: string[];
  worldSlugs?: string[];
  download?: string;
};

export type TagDefinition = {
  slug: string;
  label: string;
  group: "主题" | "内容" | "风格" | "技术" | "角色" | "世界";
  description: string;
  color: string;
  aliases: string[];
};

export type CategoryDefinition = {
  slug: string;
  label: string;
  description: string;
  contentTypes: ContentType[];
};

export type SearchDocument = {
  id: string;
  type: ContentType;
  slug: string;
  title: string;
  description: string;
  content: string;
  tags: string[];
  categories: string[];
  keywords: string[];
  url: string;
  date?: string;
  image?: string;
  parentSlug?: string;
};

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  tags: string[];
  cover: string;
  readingTime: string;
  wordCount: number;
  pinned?: boolean;
};

export type NovelSummary = {
  slug: string;
  title: string;
  subtitle: string;
  synopsis: string;
  author?: string;
  cover: string;
  status: string;
  latestChapter: string;
  chapters: number;
  progress: number;
  category?: string;
  tags?: string[];
  updatedAt?: string;
  project?: string;
};

export type ChapterSummary = {
  slug: string;
  novelSlug: string;
  title: string;
  summary: string;
  volume: string;
  order: number;
  date: string;
  tags: string[];
};

export type ArtworkSummary = {
  slug: string;
  title: string;
  description: string;
  image: string;
  model: string;
  date: string;
  tags: string[];
};

export type RelatedArchiveEntry = {
  slug: string;
  label: string;
  description: string;
  image?: string;
  available: boolean;
};
