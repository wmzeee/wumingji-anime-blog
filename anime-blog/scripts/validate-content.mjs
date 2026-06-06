import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const contentRoot = path.join(root, "content");
const errors = [];
const slugs = new Map();

const requiredByKind = {
  posts: ["slug", "title", "excerpt", "date", "author", "category", "tags", "cover"],
  characters: [
    "slug",
    "name",
    "identity",
    "description",
    "avatar",
    "updatedAt",
    "tags"
  ],
  worlds: [
    "slug",
    "name",
    "type",
    "description",
    "cover",
    "updatedAt",
    "tags"
  ],
  prompts: [
    "slug",
    "title",
    "description",
    "category",
    "target",
    "date",
    "tags",
    "isPublic"
  ]
};

const requiredJson = {
  artworks: [
    "slug",
    "title",
    "description",
    "image",
    "model",
    "prompt",
    "negativePrompt",
    "date",
    "tags",
    "project",
    "characterSlugs",
    "worldSlugs",
    "isPromptPublic"
  ],
  videos: [
    "slug",
    "title",
    "description",
    "cover",
    "platform",
    "prompt",
    "bgm",
    "dialogue",
    "storyboard",
    "process",
    "date",
    "tags",
    "project"
  ]
};

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const filePath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(filePath) : filePath;
  });
}

function requireFields(record, required, filePath) {
  for (const field of required) {
    if (record[field] === undefined || record[field] === null || record[field] === "") {
      errors.push(`${path.relative(root, filePath)} 缺少字段: ${field}`);
    }
  }
}

function registerSlug(type, slug, filePath) {
  if (!slug) return;
  const id = `${type}:${slug}`;
  if (slugs.has(id)) {
    errors.push(
      `${path.relative(root, filePath)} 与 ${path.relative(root, slugs.get(id))} 使用了重复 slug: ${id}`
    );
  } else {
    slugs.set(id, filePath);
  }
}

for (const [kind, required] of Object.entries(requiredByKind)) {
  const files = walk(path.join(contentRoot, kind)).filter((filePath) =>
    /\.(md|mdx)$/i.test(filePath)
  );
  if (files.length < 2) errors.push(`${kind} 至少需要 2 个示例文件`);

  for (const filePath of files) {
    const parsed = matter(fs.readFileSync(filePath, "utf8"));
    requireFields(parsed.data, required, filePath);
    registerSlug(kind, parsed.data.slug, filePath);
  }
}

const novelFiles = walk(path.join(contentRoot, "novels")).filter((filePath) =>
  /\.(md|mdx)$/i.test(filePath)
);
if (novelFiles.length < 2) errors.push("novels 至少需要 2 个示例文件");
for (const filePath of novelFiles) {
  const parsed = matter(fs.readFileSync(filePath, "utf8"));
  const required =
    parsed.data.kind === "chapter"
      ? ["kind", "slug", "novelSlug", "title", "summary", "volume", "order", "date", "tags"]
      : [
          "kind",
          "slug",
          "title",
          "subtitle",
          "synopsis",
          "author",
          "cover",
          "status",
          "date",
          "updatedAt",
          "tags",
          "project",
          "characterSlugs",
          "worldSlugs"
        ];
  requireFields(parsed.data, required, filePath);
  registerSlug(parsed.data.kind ?? "novel", parsed.data.slug, filePath);
}

for (const [kind, required] of Object.entries(requiredJson)) {
  const files = walk(path.join(contentRoot, kind)).filter((filePath) =>
    filePath.endsWith(".json")
  );
  if (files.length < 2) errors.push(`${kind} 至少需要 2 个示例文件`);

  for (const filePath of files) {
    const record = JSON.parse(fs.readFileSync(filePath, "utf8"));
    requireFields(record, required, filePath);
    registerSlug(kind, record.slug, filePath);
  }
}

for (const fileName of ["tags.json", "categories.json"]) {
  const filePath = path.join(contentRoot, "tags", fileName);
  if (!fs.existsSync(filePath)) {
    errors.push(`缺少标签结构文件: content/tags/${fileName}`);
  } else {
    JSON.parse(fs.readFileSync(filePath, "utf8"));
  }
}

if (errors.length) {
  console.error(`内容检查失败，共 ${errors.length} 项：`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`内容检查通过：${slugs.size} 个唯一内容标识。`);
