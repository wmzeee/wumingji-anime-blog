import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type {
  ArtworkRecord,
  CategoryDefinition,
  ChapterFrontmatter,
  ChapterSummary,
  CharacterFrontmatter,
  ContentType,
  NovelFrontmatter,
  PostFrontmatter,
  PostSummary,
  PromptFrontmatter,
  RelatedArchiveEntry,
  SearchDocument,
  TagDefinition,
  VideoRecord,
  WorldFrontmatter
} from "@/lib/content-types";

const contentRoot = path.join(process.cwd(), "content");

export type ContentKind =
  | "posts"
  | "novels"
  | "characters"
  | "worlds"
  | "artworks"
  | "videos"
  | "prompts"
  | "tags";

export type ContentDocument<T = Record<string, unknown>> = {
  slug: string;
  data: T;
  content: string;
  filePath: string;
};

type TagIndex = {
  tags: TagDefinition[];
};

type CategoryIndex = {
  categories: CategoryDefinition[];
};

function walk(directory: string): string[] {
  if (!fs.existsSync(directory)) {
    return [];
  }

  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolutePath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(absolutePath) : absolutePath;
  });
}

function compareDateDesc(left?: string, right?: string) {
  return (right ?? "").localeCompare(left ?? "");
}

function readJson<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
}

function stripMarkdown(value: string) {
  return value
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/[*_~|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function unique(values: string[]) {
  return [...new Set(values.filter(Boolean))];
}

function findByDataSlug<T extends { slug: string }>(
  documents: ContentDocument<T>[],
  slug: string
) {
  return documents.find((document) => document.data.slug === slug);
}

export function getContentDocuments<T = Record<string, unknown>>(
  kind: ContentKind
): ContentDocument<T>[] {
  const directory = path.join(contentRoot, kind);

  return walk(directory)
    .filter((filePath) => /\.(md|mdx)$/i.test(filePath))
    .map((filePath) => {
      const source = fs.readFileSync(filePath, "utf8");
      const parsed = matter(source);
      const relativePath = path.relative(directory, filePath);

      return {
        slug: relativePath.replace(/\\/g, "/").replace(/\.(md|mdx)$/i, ""),
        data: parsed.data as T,
        content: parsed.content,
        filePath
      };
    });
}

export function getJsonContent<T>(
  kind: Extract<ContentKind, "artworks" | "videos">
): T[] {
  const directory = path.join(contentRoot, kind);

  return walk(directory)
    .filter((filePath) => filePath.endsWith(".json"))
    .map((filePath) => readJson<T>(filePath));
}

export function getPosts() {
  return getContentDocuments<PostFrontmatter>("posts")
    .filter((post) => !post.data.draft)
    .sort((left, right) => compareDateDesc(left.data.date, right.data.date));
}

export function getPostBySlug(slug: string) {
  return findByDataSlug(getPosts(), slug);
}

export function countContentWords(content: string) {
  const plainText = stripMarkdown(content);
  const cjkCharacters = plainText.match(/[\u3400-\u9fff]/g)?.length ?? 0;
  const latinWords =
    plainText
      .replace(/[\u3400-\u9fff]/g, " ")
      .match(/[a-zA-Z0-9]+(?:['’-][a-zA-Z0-9]+)*/g)?.length ?? 0;

  return cjkCharacters + latinWords;
}

export function getPostSummary(
  post: ContentDocument<PostFrontmatter>
): PostSummary {
  const wordCount = countContentWords(post.content);
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 400));

  return {
    slug: post.data.slug,
    title: post.data.title,
    excerpt: post.data.excerpt,
    date: post.data.date,
    category: post.data.category,
    tags: post.data.tags,
    cover: post.data.cover,
    readingTime: `${readingMinutes} 分钟`,
    wordCount,
    pinned: post.data.pinned
  };
}

export function getPostSummaries() {
  return getPosts().map(getPostSummary);
}

export type PostHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export function slugifyHeading(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[`*_~[\](){}<>]/g, "")
    .replace(/[^\p{Letter}\p{Number}\u3400-\u9fff]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

export function getPostHeadings(content: string): PostHeading[] {
  return [...content.matchAll(/^(#{2,3})\s+(.+)$/gm)].map((match) => {
    const text = match[2].replace(/\[(.+?)]\(.+?\)/g, "$1").trim();

    return {
      id: slugifyHeading(text),
      text,
      level: match[1].length as 2 | 3
    };
  });
}

export function getRelatedPosts(slug: string, limit = 3) {
  const current = getPostBySlug(slug);

  if (!current) {
    return [];
  }

  return getPosts()
    .filter((post) => post.data.slug !== slug)
    .map((post) => {
      const sharedTags = post.data.tags.filter((tag) =>
        current.data.tags.includes(tag)
      ).length;
      const sameCategory =
        post.data.category === current.data.category ? 2 : 0;

      return {
        post,
        score: sharedTags * 3 + sameCategory
      };
    })
    .sort(
      (left, right) =>
        right.score - left.score ||
        compareDateDesc(left.post.data.date, right.post.data.date)
    )
    .slice(0, limit)
    .map(({ post }) => getPostSummary(post));
}

export function getNovelDocuments() {
  return getContentDocuments<NovelFrontmatter | ChapterFrontmatter>("novels");
}

export function getNovels() {
  return getNovelDocuments()
    .filter(
      (document): document is ContentDocument<NovelFrontmatter> =>
        document.data.kind === "novel"
    )
    .sort((left, right) =>
      compareDateDesc(left.data.updatedAt, right.data.updatedAt)
    );
}

export function getNovelBySlug(slug: string) {
  return findByDataSlug(getNovels(), slug);
}

export function getChapters(novelSlug?: string) {
  return getNovelDocuments()
    .filter(
      (document): document is ContentDocument<ChapterFrontmatter> =>
        document.data.kind === "chapter"
    )
    .filter((chapter) =>
      novelSlug ? chapter.data.novelSlug === novelSlug : true
    )
    .sort((left, right) => left.data.order - right.data.order);
}

export function getChapterBySlug(novelSlug: string, slug: string) {
  return getChapters(novelSlug).find(
    (chapter) => chapter.data.slug === slug
  );
}

function getNovelCategory(novel: NovelFrontmatter) {
  return novel.tags.find((tag) => tag.includes("小说")) ?? "小说连载";
}

export function getNovelSummary(
  novel: ContentDocument<NovelFrontmatter>
): import("@/lib/content-types").NovelSummary {
  const chapters = getChapters(novel.data.slug);
  const latestChapter = chapters.at(-1);

  return {
    slug: novel.data.slug,
    title: novel.data.title,
    subtitle: novel.data.subtitle,
    synopsis: novel.data.synopsis,
    author: novel.data.author,
    cover: novel.data.cover,
    status: novel.data.status,
    latestChapter: latestChapter?.data.title ?? "尚未公开章节",
    chapters: chapters.length,
    progress: novel.data.status === "已完结" ? 100 : Math.min(90, chapters.length * 10),
    category: getNovelCategory(novel.data),
    tags: novel.data.tags,
    updatedAt: novel.data.updatedAt,
    project: novel.data.project
  };
}

export function getNovelSummaries() {
  return getNovels().map(getNovelSummary);
}

export function getChapterSummary(
  chapter: ContentDocument<ChapterFrontmatter>
): ChapterSummary {
  return {
    slug: chapter.data.slug,
    novelSlug: chapter.data.novelSlug,
    title: chapter.data.title,
    summary: chapter.data.summary,
    volume: chapter.data.volume,
    order: chapter.data.order,
    date: chapter.data.date,
    tags: chapter.data.tags
  };
}

export type ChapterVolume = {
  title: string;
  chapters: ChapterSummary[];
};

export function getChapterVolumes(novelSlug: string): ChapterVolume[] {
  const groups = new Map<string, ChapterSummary[]>();

  for (const chapter of getChapters(novelSlug)) {
    const chapters = groups.get(chapter.data.volume) ?? [];
    chapters.push(getChapterSummary(chapter));
    groups.set(chapter.data.volume, chapters);
  }

  return [...groups].map(([title, chapters]) => ({ title, chapters }));
}

export function getChapterNavigation(novelSlug: string, chapterSlug: string) {
  const chapters = getChapters(novelSlug);
  const index = chapters.findIndex(
    (chapter) => chapter.data.slug === chapterSlug
  );

  if (index < 0) {
    return { previous: undefined, next: undefined };
  }

  return {
    previous: chapters[index - 1]
      ? getChapterSummary(chapters[index - 1])
      : undefined,
    next: chapters[index + 1]
      ? getChapterSummary(chapters[index + 1])
      : undefined
  };
}

export function getCharacters() {
  return getContentDocuments<CharacterFrontmatter>("characters").sort(
    (left, right) => left.data.name.localeCompare(right.data.name, "zh-CN")
  );
}

export function getCharacterBySlug(slug: string) {
  return findByDataSlug(getCharacters(), slug);
}

export function getWorlds() {
  return getContentDocuments<WorldFrontmatter>("worlds").sort((left, right) =>
    right.data.updatedAt.localeCompare(left.data.updatedAt)
  );
}

export function getWorldBySlug(slug: string) {
  return findByDataSlug(getWorlds(), slug);
}

export function getNovelsForCharacter(characterSlug: string) {
  return getNovels().filter((novel) =>
    novel.data.characterSlugs.includes(characterSlug)
  );
}

export function getNovelsForWorld(worldSlug: string) {
  return getNovels().filter((novel) => novel.data.worldSlugs.includes(worldSlug));
}

export function getCharactersForWorld(worldSlug: string) {
  return getCharacters().filter((character) =>
    character.data.worldSlugs.includes(worldSlug)
  );
}

export function getWorldsForCharacter(characterSlug: string) {
  return getWorlds().filter((world) =>
    world.data.characterSlugs.includes(characterSlug)
  );
}

export type MarkdownSection = {
  title: string;
  body: string;
};

export function getMarkdownSections(content: string): MarkdownSection[] {
  const normalized = content.replace(/^\s*#\s+.+\r?\n+/, "").trim();
  const matches = [...normalized.matchAll(/^##\s+(.+)$/gm)];

  if (matches.length === 0) {
    return normalized ? [{ title: "档案正文", body: normalized }] : [];
  }

  const sections: MarkdownSection[] = [];
  const introduction = normalized.slice(0, matches[0].index).trim();

  if (introduction) {
    sections.push({ title: "档案摘要", body: introduction });
  }

  matches.forEach((match, index) => {
    const start = (match.index ?? 0) + match[0].length;
    const end = matches[index + 1]?.index ?? normalized.length;
    sections.push({
      title: match[1].trim(),
      body: normalized.slice(start, end).trim()
    });
  });

  return sections;
}

export function getPrompts() {
  return getContentDocuments<PromptFrontmatter>("prompts").sort((left, right) =>
    compareDateDesc(left.data.date, right.data.date)
  );
}

export function getPromptBySlug(slug: string) {
  return findByDataSlug(getPrompts(), slug);
}

export function getArtworks() {
  return getJsonContent<ArtworkRecord>("artworks").sort((left, right) =>
    compareDateDesc(left.date, right.date)
  );
}

export function getArtworkBySlug(slug: string) {
  return getArtworks().find((artwork) => artwork.slug === slug);
}

export function getVideos() {
  return getJsonContent<VideoRecord>("videos").sort((left, right) =>
    compareDateDesc(left.date, right.date)
  );
}

export function getVideoBySlug(slug: string) {
  return getVideos().find((video) => video.slug === slug);
}

export function getRelatedCharacters(slugs: string[]): RelatedArchiveEntry[] {
  const characters = new Map(
    getCharacters().map((character) => [character.data.slug, character])
  );

  return slugs.map((slug) => {
    const character = characters.get(slug);

    return character
      ? {
          slug,
          label: character.data.name,
          description: character.data.identity,
          image: character.data.avatar,
          available: true
        }
      : {
          slug,
          label: slug,
          description: "角色档案尚未建立",
          available: false
        };
  });
}

export function getRelatedWorlds(slugs: string[]): RelatedArchiveEntry[] {
  const worlds = new Map(getWorlds().map((world) => [world.data.slug, world]));

  return slugs.map((slug) => {
    const world = worlds.get(slug);

    return world
      ? {
          slug,
          label: world.data.name,
          description: world.data.type,
          image: world.data.cover,
          available: true
        }
      : {
          slug,
          label: slug,
          description: "世界观档案尚未建立",
          available: false
        };
  });
}

export function getTagDefinitions() {
  return readJson<TagIndex>(path.join(contentRoot, "tags", "tags.json")).tags;
}

export function getCategoryDefinitions() {
  return readJson<CategoryIndex>(
    path.join(contentRoot, "tags", "categories.json")
  ).categories;
}

export function getTagUsage() {
  const tags = [
    ...getPosts().flatMap((item) => item.data.tags),
    ...getNovelDocuments().flatMap((item) => item.data.tags),
    ...getCharacters().flatMap((item) => item.data.tags),
    ...getWorlds().flatMap((item) => item.data.tags),
    ...getPrompts().flatMap((item) => item.data.tags),
    ...getArtworks().flatMap((item) => item.tags),
    ...getVideos().flatMap((item) => item.tags)
  ];

  return tags.reduce<Record<string, number>>((usage, tag) => {
    usage[tag] = (usage[tag] ?? 0) + 1;
    return usage;
  }, {});
}

function documentToSearch(
  type: ContentType,
  document: ContentDocument<Record<string, unknown>>,
  options: {
    title: string;
    description: string;
    tags: string[];
    categories?: string[];
    keywords?: string[];
    url: string;
    date?: string;
    image?: string;
    parentSlug?: string;
  }
): SearchDocument {
  const slug = String(document.data.slug ?? document.slug);

  return {
    id: `${type}:${slug}`,
    type,
    slug,
    title: options.title,
    description: options.description,
    content: stripMarkdown(document.content),
    tags: unique(options.tags),
    categories: unique(options.categories ?? []),
    keywords: unique(options.keywords ?? []),
    url: options.url,
    date: options.date,
    image: options.image,
    parentSlug: options.parentSlug
  };
}

export function buildSearchIndex(): SearchDocument[] {
  const posts = getPosts().map((document) =>
    documentToSearch(
      "post",
      document as ContentDocument<Record<string, unknown>>,
      {
        title: document.data.title,
        description: document.data.excerpt,
        tags: document.data.tags,
        categories: [document.data.category],
        keywords: [document.data.author],
        url: `/posts/${document.data.slug}`,
        date: document.data.date,
        image: document.data.cover
      }
    )
  );

  const novels = getNovels().map((document) =>
    documentToSearch(
      "novel",
      document as ContentDocument<Record<string, unknown>>,
      {
        title: document.data.title,
        description: document.data.synopsis,
        tags: document.data.tags,
        categories: ["小说"],
        keywords: [document.data.subtitle, document.data.project],
        url: `/novels/${document.data.slug}`,
        date: document.data.updatedAt,
        image: document.data.cover
      }
    )
  );

  const chapters = getChapters().map((document) =>
    documentToSearch(
      "chapter",
      document as ContentDocument<Record<string, unknown>>,
      {
        title: document.data.title,
        description: document.data.summary,
        tags: document.data.tags,
        categories: ["小说章节", document.data.volume],
        keywords: [document.data.novelSlug],
        url: `/novels/${document.data.novelSlug}/${document.data.slug}`,
        date: document.data.date,
        parentSlug: document.data.novelSlug
      }
    )
  );

  const characters = getCharacters().map((document) =>
    documentToSearch(
      "character",
      document as ContentDocument<Record<string, unknown>>,
      {
        title: document.data.name,
        description: document.data.description,
        tags: document.data.tags,
        categories: ["角色设定"],
        keywords: [
          ...document.data.aliases,
          document.data.identity,
          ...document.data.works
        ],
        url: `/characters/${document.data.slug}`,
        date: document.data.updatedAt,
        image: document.data.avatar
      }
    )
  );

  const worlds = getWorlds().map((document) =>
    documentToSearch(
      "world",
      document as ContentDocument<Record<string, unknown>>,
      {
        title: document.data.name,
        description: document.data.description,
        tags: document.data.tags,
        categories: ["世界观", document.data.type],
        keywords: document.data.factions,
        url: `/worlds/${document.data.slug}`,
        date: document.data.updatedAt,
        image: document.data.cover
      }
    )
  );

  const prompts = getPrompts().map((document) =>
    documentToSearch(
      "prompt",
      document as ContentDocument<Record<string, unknown>>,
      {
        title: document.data.title,
        description: document.data.description,
        tags: document.data.tags,
        categories: ["提示词", document.data.category],
        keywords: [document.data.target],
        url: `/tools/prompts/${document.data.slug}`,
        date: document.data.date
      }
    )
  );

  const artworks: SearchDocument[] = getArtworks().map((artwork) => ({
    id: `artwork:${artwork.slug}`,
    type: "artwork",
    slug: artwork.slug,
    title: artwork.title,
    description: artwork.description,
    content: artwork.isPromptPublic
      ? `${artwork.prompt} ${artwork.negativePrompt}`
      : "",
    tags: artwork.tags,
    categories: ["AI 图片", artwork.project],
    keywords: unique([
      artwork.model,
      ...artwork.characterSlugs,
      ...artwork.worldSlugs
    ]),
    url: `/artworks/${artwork.slug}`,
    date: artwork.date,
    image: artwork.image
  }));

  const videos: SearchDocument[] = getVideos().map((video) => ({
    id: `video:${video.slug}`,
    type: "video",
    slug: video.slug,
    title: video.title,
    description: video.description,
    content: [
      video.prompt,
      ...video.dialogue,
      ...video.storyboard.map((shot) => shot.description),
      ...video.process
    ].join(" "),
    tags: video.tags,
    categories: ["AI 视频", video.project],
    keywords: [
      video.platform,
      video.bgm,
      ...(video.characterSlugs ?? []),
      ...(video.worldSlugs ?? [])
    ],
    url: `/videos/${video.slug}`,
    date: video.date,
    image: video.cover
  }));

  return [
    ...posts,
    ...novels,
    ...chapters,
    ...characters,
    ...worlds,
    ...artworks,
    ...videos,
    ...prompts
  ].sort((left, right) => compareDateDesc(left.date, right.date));
}
