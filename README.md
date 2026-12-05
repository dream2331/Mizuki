# 雾屿工坊 · Mizuki 版

基于 [Mizuki](https://github.com/matsuzaka-yuki/Mizuki)（Astro 7 + Tailwind）的二次元博客，内容方向：galgame 教程 + AI 部署教程。

---

## 一、本地开发

```bash
pnpm install
pnpm dev
```

打开 http://localhost:3000

> 本机 Node 和 pnpm 是便携版，装在 `..\tools\` 里，已加入用户环境变量，新开终端直接用。

## 二、构建

```bash
pnpm exec astro build
```

产物在 `dist/`。完整构建（含搜索索引）用：

```bash
pnpm exec astro build && npx pagefind --site dist
```

## 三、写文章

在 `src/content/posts/` 新建 `.md` 文件，开头 front-matter 格式：

```yaml
---
title: 文章标题
published: 2026-12-05
description: 一段简介，会显示在列表里
tags: [galgame, 教程]
category: Galgame
draft: false
---
```

正文正常写 Markdown。`draft: true` 的文章不会发布。

## 四、改配置

| 想改的东西 | 文件 |
|---|---|
| 站点名、副标题、网址、首页大标题 | `src/config/siteConfig.ts` |
| 头像、昵称、简介、社交链接 | `src/config/profileConfig.ts` |
| 导航栏 | `src/config/navBarConfig.ts` |
| 侧边栏卡片和顺序 | `src/config/sidebarConfig.ts` |
| 公告栏 | `src/config/announcementConfig.ts` |
| 看板娘（模型、台词） | `src/config/pioConfig.ts` |
| 关于页 | `src/content/spec/about.md` |
| 友链数据 | `src/data/friends.ts` |

改完 `pnpm dev` 会自动热更新；部署前重新 build。

## 五、部署到 Cloudflare Pages

1. 把项目推到自己的 GitHub 仓库。
2. Cloudflare → `Workers & Pages` → `Create` → `Pages` → `Connect to Git`。
3. 构建配置：

| 配置项 | 值 |
|---|---|
| Framework preset | None |
| Build command | `pnpm install && pnpm exec astro build && npx pagefind --site dist` |
| Build output directory | `dist` |

4. 环境变量：

| 变量 | 值 |
|---|---|
| `NODE_VERSION` | `22` |
| `PNPM_VERSION` | `11.5.3` |

5. 部署成功后拿到 `xxx.pages.dev` 地址。
6. 域名绑定：Cloudflare Pages → Custom domains → 添加域名；华为云域名把 NS 改到 Cloudflare 即可，不需要备案。

## 六、注意

- `.env` 已加入 `.gitignore`，不要把密钥提交上去。
- `siteConfig.ts` 里的 `siteURL` 先填占位，域名确定后改成正式地址（影响 RSS、sitemap）。
- 图片放 `public/` 下，引用用 `/xxx.png`。
- 升级模板：替换整个项目文件后重新 `pnpm install`，注意保留自己的 `src/config/` 和 `src/content/`。
