# YI NIAO — Editorial Designer Portfolio

基于 React、Vite 与 React Router 的 UI / AI / 动效设计师个人作品集基础工程。视觉系统采用瑞士国际主义网格、杂志封面式排版、黑白人物摄影占位、绿色几何图形与细线分区。

## 本地运行

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

## 目录结构

```text
.
├─ public/
│  └─ assets/
│     ├─ profile-female.png
│     ├─ profile-placeholder.svg
│     ├─ project-fitness-app.svg
│     ├─ project-smart-fitness.svg
│     ├─ project-retail-campaign.svg
│     ├─ project-ai-experiment.svg
│     ├─ project-brand-system.svg
│     └─ project-motion-design.svg
├─ src/
│  ├─ components/
│  │  ├─ BrandHeader.jsx
│  │  ├─ HeroSection.jsx
│  │  ├─ ProfileInfo.jsx
│  │  ├─ ProjectCard.jsx
│  │  ├─ ProjectsSection.jsx
│  │  ├─ SkillsExperience.jsx
│  │  ├─ CapabilityCard.jsx
│  │  ├─ CapabilitiesSection.jsx
│  │  ├─ ContactFooter.jsx
│  │  ├─ SectionTitle.jsx
│  │  └─ useReveal.js
│  ├─ data/
│  │  ├─ projects.js
│  │  ├─ profile.js
│  │  └─ capabilities.js
│  ├─ pages/
│  │  ├─ Home.jsx
│  │  └─ ProjectDetail.jsx
│  ├─ styles/
│  │  ├─ reset.css
│  │  ├─ variables.css
│  │  ├─ global.css
│  │  └─ responsive.css
│  ├─ App.jsx
│  └─ main.jsx
├─ index.html
├─ package.json
└─ vite.config.js
```

## 路由

- 首页：`/`
- 项目详情：`/projects/:slug`

项目卡片、上一项目与下一项目均由 `src/data/projects.js` 自动生成。

## 内容替换入口

- 姓名、简介、联系方式、经验数字、社交链接：`src/data/profile.js`
- 项目标题、封面、标签、职责、周期和成果：`src/data/projects.js`
- 技能分类与四项核心能力：`src/data/capabilities.js`
- 首页女性人物：替换 `public/assets/profile-female.png`，保持文件名不变即可
- 项目封面：替换 `public/assets/project-*.svg`，或在项目数据中修改 `cover` 路径
- 全局配色、版心和字体：`src/styles/variables.css`
- 桌面布局与核心交互：`src/styles/global.css`
- 1440 / 1200 / 900 / 640 断点：`src/styles/responsive.css`

联系表单为纯前端演示，包含姓名、邮箱和留言的基础校验，不会向外部服务提交数据。
