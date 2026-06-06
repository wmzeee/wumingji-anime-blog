import fs from "node:fs";
import path from "node:path";

const [sourcePath] = process.argv.slice(2);

if (!sourcePath) {
  console.error("用法: node scripts/import-novel-volume.mjs <txt 文件路径>");
  process.exit(1);
}

const source = fs.readFileSync(sourcePath, "utf8").replace(/^\uFEFF/, "");
const lines = source.split(/\r?\n/);
const volumeTitle = lines.find((line) => line.trim())?.trim() || "第一卷";
const chapterPattern = /^第(\d+)章\s*(.*)$/;
const chapters = [];
let current;

for (const line of lines) {
  const match = line.trim().match(chapterPattern);

  if (match) {
    if (current) {
      chapters.push(current);
    }
    current = {
      number: Number(match[1]),
      title: match[2].trim() || `第${match[1]}章`,
      lines: []
    };
    continue;
  }

  if (current) {
    current.lines.push(line.replace(/^[\s　]+/, "").trimEnd());
  }
}

if (current) {
  chapters.push(current);
}

if (chapters.length === 0) {
  console.error("没有识别到“第N章”格式的章节。");
  process.exit(1);
}

const outputDirectory = path.join(
  process.cwd(),
  "content",
  "novels",
  "impersonated-hero"
);
fs.mkdirSync(outputDirectory, { recursive: true });

const quote = (value) => JSON.stringify(value);
const cleanBody = (chapterLines) =>
  chapterLines
    .join("\n")
    .trim()
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n\n");
const summarize = (body) => {
  const firstParagraph = body.split(/\n\n+/)[0].replace(/\s+/g, " ").trim();
  return firstParagraph.length > 72
    ? `${firstParagraph.slice(0, 72)}……`
    : firstParagraph;
};

const novelSource = `---
kind: "novel"
slug: "impersonated-hero-stirs-the-world"
title: "冒充侠客后，我搅动天下风云"
subtitle: "一张假路引、一个冒牌侠名，以及被意外搅动的天下棋局。"
synopsis: "胡安鹊穿越到景和年间，刚进定安都便因假路引入狱。被定安王府捞出后，他从市井眼线起步，在江湖、王府、修律司与北境战事之间，用一个冒牌侠客的身份搅动天下风云。"
author: "无名字额额额"
cover: "/images/rainy-shrine.png"
status: "连载中"
date: "2026-05-08"
updatedAt: "2026-05-08"
tags: ["东方玄幻", "穿越", "侠客", "权谋", "江湖"]
project: "冒充侠客后，我搅动天下风云"
characterSlugs: []
worldSlugs: []
---

# 冒充侠客后，我搅动天下风云

景和年间，朝堂、藩王与江湖各有自己的棋局。

胡安鹊拿着一张假路引走进定安都，也拿起了一个本不属于他的侠客身份。

## 已导入卷册

- ${volumeTitle}
- 共 ${chapters.length} 章（含楔子）
`;

fs.writeFileSync(
  path.join(outputDirectory, "index.mdx"),
  novelSource,
  "utf8"
);

for (const chapter of chapters) {
  const body = cleanBody(chapter.lines);
  const paddedNumber = String(chapter.number).padStart(3, "0");
  const displayTitle =
    chapter.number === 0
      ? "第000章：楔子"
      : `第${paddedNumber}章：${chapter.title}`;
  const chapterSource = `---
kind: "chapter"
slug: "chapter-${paddedNumber}"
novelSlug: "impersonated-hero-stirs-the-world"
title: ${quote(displayTitle)}
summary: ${quote(summarize(body))}
volume: ${quote(volumeTitle)}
order: ${chapter.number}
date: "2026-05-08"
tags: ["东方玄幻", "穿越", "侠客", "定安都"]
---

# ${displayTitle}

${body}
`;

  fs.writeFileSync(
    path.join(outputDirectory, `chapter-${paddedNumber}.mdx`),
    chapterSource,
    "utf8"
  );
}

console.log(
  `已导入《冒充侠客后，我搅动天下风云》${volumeTitle}：${chapters.length} 章。`
);
