# SILENT-RAM · 主机运行日志

个人博客（Astro 静态站，示波器仪器面板视觉）。

## 日常使用：写一篇新文章只需要两步

1. 在 `src/content/notes/` 新建一个 `.md` 文件（文件名即 URL）：
   ```markdown
   ---
   title: 文章标题
   date: 2026-11-28
   channel: ch2        # ch1硬件 / ch2部署 / ch3逆向安全 / ch4数据
   summary: 一句话摘要（列表页显示）
   ---
   正文用 Markdown 随便写。
   ```
2. 保存后 `npm run dev` 本地看效果，满意就提交推送 —— GitHub Actions 自动构建发布。

## 命令

| 命令 | 作用 |
|---|---|
| `npm run dev` | 本地预览 http://localhost:4321 |
| `npm run build` | 构建到 `dist/` |
| `npm run preview` | 预览构建产物 |

## 结构

- `src/content/notes/` — 全部文章（Markdown）
- `src/layouts/Base.astro` — 全站骨架（侧栏铭牌/导航/通道图例）
- `src/pages/` — 首页、日志列表、文章页、项目页（BOM 表）、关于
- `src/styles/global.css` — 设计 token 与全站样式
- `.github/workflows/deploy.yml` — push 即自动部署 GitHub Pages

## 设计说明

视觉母题：示波器。四通道四色对应四个内容栏目（CH1 硬件 / CH2 部署 / CH3 逆向与安全 / CH4 数据与 ML），首页波形上的触发点即最新文章。零 webfont 依赖（系统等宽字体栈），国内访问无阻塞。
