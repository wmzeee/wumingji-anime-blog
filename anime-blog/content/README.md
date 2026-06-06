# 内容目录

本站第一版使用本地 Markdown、MDX 与 JSON 文件，不依赖数据库。

## 目录约定

- `posts/`：博客文章，使用 `.mdx`
- `novels/`：小说元数据与章节，使用 `kind: novel` / `kind: chapter` 区分
- `characters/`：角色设定，使用 `.md`
- `worlds/`：世界观档案，使用 `.md`
- `artworks/`：AI 图片作品，使用 `.json`
- `videos/`：AI 视频作品，使用 `.json`
- `prompts/`：提示词和模板，使用 `.md`
- `tags/`：标签定义和顶层分类，使用 `.json`

所有公开内容必须提供稳定且唯一的 `slug`。运行以下命令检查内容完整性：

```bash
npm run content:check
```

将按“第N章”分隔的 TXT 第一卷导入为小说与章节 MDX：

```bash
node scripts/import-novel-volume.mjs ".\manuscripts\第一卷.txt"
```
