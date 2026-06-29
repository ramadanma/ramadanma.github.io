---
layout: single
title: "用 Jekyll + Minimal Mistakes 搭建个人博客"
date: 2026-06-29 10:16:16 +0800
categories:
  - 工具
tags:
  - jekyll
  - minimal-mistakes
  - github-pages
author_profile: true
---

这个博客基于 [Jekyll](https://jekyllrb.com/) 构建，使用 [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/) 主题，托管在 GitHub Pages 上，直接从 `main` 分支部署。

## 为什么选 Minimal Mistakes

- 直接兼容 GitHub Pages "deploy from branch"，零配置 CI/CD
- Dark / Light 多套皮肤可选
- 内置作者侧边栏、文章目录（TOC）、阅读时间
- 分类、标签归档页开箱即用
- 响应式设计，移动端体验好
- 代码高亮效果出色

## 基本结构

```
├── _config.yml          # 站点配置（主题、作者信息等）
├── _data/navigation.yml # 顶部导航菜单
├── _pages/              # 静态页面（About、分类、标签）
├── _posts/              # 博客文章（YYYY-MM-DD-title.md）
└── index.markdown       # 首页
```

## 写新文章

在 `_posts/` 下新建文件，命名格式 `YYYY-MM-DD-title.md`：

```yaml
---
layout: single
title: "文章标题"
date: 2026-06-29 12:00:00 +0800
categories:
  - 分类
tags:
  - 标签1
  - 标签2
---
```

推送到 `main` 分支，GitHub Pages 自动部署。
