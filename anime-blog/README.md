# 无名の幻想乡

一个使用 Next.js、TypeScript、Tailwind CSS、App Router 与本地 Markdown / JSON 内容源搭建的二次元个人幻想档案馆。

## 第一阶段

- Next.js App Router 基础结构
- TypeScript 与 Tailwind CSS
- 响应式全局布局
- 5 套视觉主题
- 7 套强调配色
- 深色 / 浅色模式
- 首页与主要页面路由
- 静态看板娘与随机台词
- 本地 MDX / Markdown / JSON 示例内容

## 第二阶段

- 文章、小说、章节、角色、世界观、AI 图片、AI 视频和提示词 schema
- 每类 3 个本地示例文件
- 类型化内容列表与按 `slug` 查询 API
- 小说作品与章节的关联结构
- 角色、世界、作品之间的交叉引用字段
- 标签定义、内容分类和标签使用统计
- 全站静态搜索文档生成器
- 内容字段、重复 slug 和目录完整性检查

## 本地启动

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:3000`。

检查 TypeScript、内容结构和生产构建：

```bash
npm run typecheck
npm run content:check
npm run build
```

## 内容目录

- `content/posts/`：博客文章
- `content/novels/`：小说与章节
- `content/characters/`：角色设定
- `content/worlds/`：世界观设定
- `content/artworks/`：AI 图片作品数据
- `content/videos/`：AI 视频作品数据
- `content/prompts/`：提示词与模板
- `content/tags/`：正式标签与顶层分类

第一版只使用本地内容文件，并通过 `lib/content.ts` 统一读取。后续接入数据库或后台时，可以替换这一层而不改动内容消费组件。
