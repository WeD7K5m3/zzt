# 张子腾 · 个人作品集

一个以作品为主角的个人作品集网站。视觉方向是暖纸色、墨黑与铜棕，中文用宋体的编辑感，英文用高对比衬线斜体，图像尽量保留原有色彩与肌理。

## 本地运行

```bash
pnpm install
pnpm dev
```

生产构建与预览：

```bash
pnpm build
pnpm preview
```

构建产物在 `dist/`。部署时需要一个 SPA fallback：所有非静态资源路径回退到 `index.html`（`/work/:category`、`/project/:slug` 都是前端路由）。

## 结构与路由

| 路径 | 内容 |
| --- | --- |
| `/` | 首页。Scroll Morph Hero 环形图像场、五本玻璃文件夹、关于与联系。 |
| `/work/:category` | 分类归档。玻璃文件夹进入后的 CardStack 项目堆叠、项目索引与下一分类。 |
| `/project/:slug` | 项目详情。全屏封面、摘要、角色、关键事实、图库与下一个项目。 |

分类：`product` / `game` / `aigc` / `photo` / `visual`。

## 三个参考组件的落点

- `src/components/ui/scroll-morph-hero.tsx`
  滚动驱动的首屏图像场。散落 → 线列 → 环形 → 底部扇形；滚轮/触摸接管前 3000px 的虚拟滚动，结束后把页面滚动交还给浏览器。
- `src/components/ui/glass-folder.tsx`
  玻璃拟态文件夹卡。每本对应一个分类，鼠标靠近时有视差与高光移动；点击后 480ms 进入分类页。
- `src/components/ui/card-stack.tsx`
  项目卡片堆叠。支持拖拽、左右方向键、圆点切换和点击当前卡片打开项目。

## 内容维护

所有文案、项目、图片路径、角色标签和事实都在 `src/data/works.ts`。新增一个项目时：

1. 把图片放进 `public/works/`。
2. 在 `projects` 数组里加一个对象，至少包含 `slug / title / en / category / year / kind / summary / description / role / facts / cover / images / accent`。
3. 如果是竖版海报或需要完整展示的封面，把 slug 加入 `src/pages/ProjectPage.tsx` 的 `HERO_CONTAIN`。
4. 如果想换分类封面，改 `categories` 里的 `cover`。

## 设计与实现说明

- 框架：React 19 + TypeScript + Vite 6 + Tailwind CSS 3。
- 路由：react-router-dom 6。
- 动效：framer-motion（拖拽、点击、布局动画）；同时处理 `prefers-reduced-motion`。
- 字体：`@fontsource-variable/inter`、`@fontsource/instrument-serif`、`@fontsource/noto-serif-sc`、`@fontsource/noto-sans-sc`。
- 图标：lucide-react。
- 字体和图片全部本地化，不依赖运行时外链。

## 部署检查

- `pnpm build` 已通过。
- 所有 14 个项目与 5 个分类路由可访问，控制台无错误、无失败请求。
- 已检查 1440px 桌面与 390px 手机视口。

---

内容与图片来自张子腾本人提供的作品集、课程作业与融媒体中心资料；「建设主艺」项目使用了融媒体中心活动海报与团队照片作为内容视觉示例。
