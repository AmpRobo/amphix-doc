# 如何制作并上线本教程网站

本文件是一份**从零开始、可复现**的指南：读完你可以自己从空目录搭出一个和本仓库一样的静态文档网站，并发布到 GitHub Pages。

任何人按顺序执行都能成功，中途每一步都有「预期结果」和「出错了怎么办」。

---

## 目录

1. [整体原理](#整体原理)
2. [环境准备](#环境准备)
3. [搭建项目骨架](#搭建项目骨架)
4. [编写站点配置](#编写站点配置)
5. [编写主题与首页](#编写主题与首页)
6. [放置文档内容](#放置文档内容)
7. [本地预览与验证](#本地预览与验证)
8. [配置 GitHub Actions 自动部署](#配置-github-actions-自动部署)
9. [开启 GitHub Pages](#开启-github-pages)
10. [上线后的日常修改流程](#上线后的日常修改流程)
11. [常见问题排查](#常见问题排查)
12. [速查表](#速查表)

---

## 整体原理

整个流程只有三层，理解了就很简单：

```
docs/                     ← 第 1 层：你的 Markdown 教程内容（唯一需要日常维护的东西）
   ↓  被 VitePress 读取
.vitepress/config.ts      ← 第 2 层：站点配置（导航、侧边栏、搜索、配色）
   ↓  npm run build
.vitepress/dist/          ← 第 3 层：编译出的静态网页（纯 HTML/CSS/JS，git 忽略）
   ↓  GitHub Actions 自动推送
GitHub Pages              ← 线上网站
```

关键点：

- **你只需要改 `docs/` 里的 Markdown 文件**，网站内容就变了。
- `.vitepress/dist/` 是构建产物，**不要手动改，也不要提交**（已在 `.gitignore` 中）。
- 每次推到 `main` 分支，GitHub Actions 会自动重新构建并发布，无需本地手工部署。

技术选型与本仓库一致：

| 项目 | 选择 | 说明 |
|------|------|------|
| 静态站点生成器 | [VitePress](https://vitepress.dev/) | Vue 官方出品，专为文档站设计，Markdown 写文档，搜索/暗色模式/响应式全自带 |
| 部署 | GitHub Actions + GitHub Pages | 免费、自动、免服务器 |
| 搜索 | VitePress 内置本地搜索 | 不需要 Algolia 账号，数据全在本地 |

---

## 环境准备

### 需要什么

| 工具 | 版本要求 | 检查命令 |
|------|----------|----------|
| Node.js | `^18.0.0` 或 `>=20.0.0` | `node -v` |
| npm | 随 Node 附带（9+） | `npm -v` |
| Git | 任意较新版本 | `git --version` |
| GitHub 账号 | — | — |

> **为什么是 Node 18+？** VitePress 依赖 Vite，Vite 5 要求 Node 18 以上。Node 16 及更早版本会在安装阶段直接报错。

### 安装 Node.js（如果没有）

推荐用 **nvm** 管理版本，方便切换：

```sh
# 1. 下载安装 nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# 2. 让 nvm 在新终端里生效
source ~/.bashrc

# 3. 安装 Node.js 20 LTS
nvm install 20
nvm use 20

# 4. 验证
node -v    # 期望输出 v20.x.x
```

Ubuntu 也可直接用 apt（但版本可能偏旧）：

```sh
sudo apt-get update
sudo apt-get install -y nodejs npm
```

### 验证环境

```sh
node -v && npm -v && git --version
```

**预期结果**：三个版本号都正常打印。如果 `node -v` 低于 18，请先升级，否则后续 `npm install` 会失败。

---

## 搭建项目骨架

### 1. 创建仓库并克隆

```sh
# 在 GitHub 上新建一个空仓库（不要勾选 "Add a README file"）
# 然后克隆下来
git clone git@github.com:你的用户名/你的仓库名.git
cd 你的仓库名
```

如果 SSH 克隆报权限错误，改用 HTTPS：

```sh
git clone https://github.com/你的用户名/你的仓库名.git
```

### 2. 创建 `package.json`

```sh
npm init -y
```

然后把内容改成下面这样（也可以直接手写这个文件）：

```json
{
  "name": "你的仓库名",
  "version": "1.0.0",
  "description": "你的网站描述",
  "type": "module",
  "private": true,
  "scripts": {
    "dev": "vitepress dev",
    "build": "vitepress build",
    "preview": "vitepress preview"
  },
  "devDependencies": {
    "vitepress": "^1.6.4"
  }
}
```

三个脚本的作用：

| 脚本 | 作用 | 什么时候用 |
|------|------|-----------|
| `npm run dev` | 启动开发服务器，改文件自动刷新 | 日常写文档时 |
| `npm run build` | 构建静态网页到 `.vitepress/dist/` | 提交前验证、CI 中 |
| `npm run preview` | 本地预览构建结果 | 模拟线上效果 |

> `npm init -y` 生成的文件里 `scripts` 是空的，直接覆盖即可。注意 `"type": "module"` 这行不能少，VitePress 配置用的是 ES Module 语法。

### 3. 创建目录结构

```sh
mkdir -p docs/public .vitepress/theme/styles .github/workflows
```

各目录用途：

```
docs/                        ← Markdown 教程内容
docs/public/                 ← 图片、logo 等静态资源
.vitepress/                  ← 站点配置
.vitepress/theme/            ← 主题定制
.vitepress/theme/styles/     ← 自定义样式
.github/workflows/           ← CI 配置
```

### 4. 安装依赖

```sh
npm install
```

**预期结果**：

```
added 125 packages, and audited 126 packages in 28s
```

可能会看到 `3 vulnerabilities (2 moderate, 1 high)` 的提示——这是 VitePress 依赖链里的传递依赖告警，**不影响构建和部署**，可以忽略。

### 5. 配置 `.gitignore`

```sh
cat >> .gitignore << 'EOF'

# Node / VitePress
node_modules
dist
.vitepress/cache
.vitepress/dist
*.log
.DS_Store
EOF
```

> `node_modules`（依赖）和 `.vitepress/dist`（构建产物）绝对不能提交。前者体积巨大，后者每次构建都不一样，提交它们会让仓库变得混乱。

---

## 编写站点配置

创建 `.vitepress/config.ts`：

```ts
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '我的文档网站',
  description: '一句话描述你的网站',
  lang: 'zh-CN',
  srcDir: 'docs',

  // GitHub Pages 项目站点路径，必须包含仓库名！
  // https://<用户名>.github.io/<仓库名>/
  base: '/你的仓库名/',

  head: [
    // head 里的路径不会自动加 base，必须手动带上仓库名
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/你的仓库名/logo.svg' }],
  ],

  markdown: {
    lineNumbers: true,
  },

  themeConfig: {
    logo: '/logo.svg',

    // 顶部导航
    nav: [
      { text: '首页', link: '/' },
      { text: '开始阅读', link: '/guide/getting-started' },
    ],

    // 左侧边栏
    sidebar: [
      {
        text: '指南',
        collapsed: false,
        items: [
          { text: '入门', link: '/guide/getting-started' },
          { text: '进阶', link: '/guide/advanced' },
        ],
      },
    ],

    // 本地搜索（无需外部服务）
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
        },
      },
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/你的用户名/你的仓库名' },
    ],

    outline: [2, 3],
    lastUpdated: true,
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
  },
})
```

### 三个必须注意的配置项

**① `base` —— 最容易出错的地方**

GitHub Pages 项目站点实际访问路径是 `https://用户名.github.io/仓库名/`，所以 `base` 必须写成 `/仓库名/`。

如果漏掉或写错，构建**不会报错**，但线上页面白屏（CSS/JS 全部 404）。验证方法：

```sh
npm run build
grep -o 'href="/[^"]*assets[^"]*css"' .vitepress/dist/index.html
```

正确输出应以 `/你的仓库名/assets/` 开头。

**② `srcDir: 'docs'`**

告诉 VitePress 去 `docs/` 目录找 Markdown。如果你想用根目录，把这行删掉即可。

**③ 侧边栏 `link` 必须带前导斜杠**

```ts
{ text: '入门', link: '/guide/getting-started' }   // ✅ 正确
{ text: '入门', link: 'guide/getting-started' }    // ❌ 错误，不会生效
```

链接对应的是文件路径去掉 `.md` 后缀。例如 `docs/guide/getting-started.md` → `/guide/getting-started`。

### 可选：添加第二种语言

本站是中英双语的：英文是默认语言，简体中文放在 `/zh/` 下。想做同样的效果，就把每个页面按相同的相对路径在 `docs/zh/` 下再放一份，并在配置里声明两种语言，各自拥有独立的 `nav` 和 `sidebar`：

```ts
export default defineConfig({
  // ...
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      themeConfig: { nav: [/* 链接形如 /guide/... */], sidebar: [/* ... */] },
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      themeConfig: { nav: [/* 链接形如 /zh/guide/... */], sidebar: [/* ... */] },
    },
  },
})
```

这样 VitePress 会显示语言切换按钮，切换时跳到另一种语言的同一页面；本地搜索也会为每种语言分别建立索引。完整示例（包括界面文字的翻译）见本仓库的 `.vitepress/config.ts`。

---

## 编写主题与首页

### 1. 主题入口 `.vitepress/theme/index.ts`

```ts
import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import './styles/vars.css'

export default {
  extends: DefaultTheme,
} satisfies Theme
```

### 2. 自定义配色 `.vitepress/theme/styles/vars.css`

```css
:root {
  --vp-c-brand: #3b82f6;
  --vp-c-brand-light: #60a5fa;
  --vp-c-brand-lighter: #93c5fd;
  --vp-c-brand-lightest: #bfdbfe;
  --vp-c-brand-dark: #2563eb;
  --vp-c-brand-darker: #1d4ed8;
  --vp-c-brand-dimm: rgba(59, 130, 246, 0.12);
}

/* 首页渐变标题 */
:root {
  --vp-home-hero-name-color: transparent;
  --vp-home-hero-name-background: -webkit-linear-gradient(120deg, #3b82f6 30%, #06b6d4);
}
```

改主色调只需改 `--vp-c-brand` 这一个值，全站按钮、链接、强调色都会跟着变。

### 3. 首页 `docs/index.md`

```markdown
---
layout: home

hero:
  name: "我的文档网站"
  text: "清晰的一句话副标题"
  tagline: "更详细的介绍文案"
  actions:
    - theme: brand
      text: 开始阅读
      link: /guide/getting-started
    - theme: alt
      text: View on GitHub
      link: https://github.com/你的用户名/你的仓库名

features:
  - icon: 🚀
    title: 快速上手
    details: 这里写这个功能的简短描述。
    link: /guide/getting-started

  - icon: 📖
    title: 完整文档
    details: 这里写这个功能的简短描述。
    link: /guide/advanced
---
```

> `---` 包裹的这段是 **frontmatter**，必须放在文件最开头，中间不能有空行，否则不生效。

### 4. 站点图标 `docs/public/logo.svg`

创建一个简单的 SVG：

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect x="2" y="2" width="60" height="60" rx="14" fill="#3b82f6" />
  <text x="32" y="42" font-size="32" text-anchor="middle" fill="#fff">D</text>
</svg>
```

放在 `docs/public/` 下，访问路径就是 `/logo.svg`（不含 `public`）。

---

## 放置文档内容

### 目录约定

```
docs/
├── index.md              ← 首页（特殊文件名）
├── guide/
│   ├── getting-started.md
│   └── advanced.md
└── public/
    └── logo.svg
```

### 写一篇文档

```markdown
# 一级标题

开头一句话简介。

## 二级标题

正文内容。

### 三级标题

- 列表项
- 列表项

```sh
sudo apt-get install 示例命令
```
```

### 关于代码块语言标注

**必须标注语言**，否则没有语法高亮：

| 标注 | 用途 |
|------|------|
| `sh` / `bash` | Shell 命令 |
| `python` | Python |
| `json` | JSON |
| `c` / `cpp` | C / C++ |
| `ini` | 配置文件、ini 风格 |
| `yaml` | YAML |

> 标了 VitePress 不认识的语言（如 `kconfig`）**不会报错**，但会退化成纯文本。构建时会看到 `The language 'xxx' is not loaded` 的提示，把它换成受支持的即可。

### 文档之间的相对链接

同一目录内用相对路径：

```markdown
参见 [进阶指南](./advanced.md)
```

跨目录用 `../`：

```markdown
参见 [NuttX 指南](../embedded_hardware/nuttx_driver_porting_guide.md)
```

> **重要**：链接到 `.sh`、`.py` 等非 Markdown 文件时，VitePress 会把它当成页面并检查，**找不到就直接让构建失败**。解决方案是改用 GitHub 绝对链接：
>
> ```markdown
> [setup-dev-env.sh](https://github.com/用户名/仓库名/blob/main/docs/xxx/setup-dev-env.sh)
> ```

---

## 本地预览与验证

### 启动开发服务器

```sh
npm run dev
```

**预期结果**：

```
  vitepress v1.6.4

  ➜  Local:   http://localhost:5173/你的仓库名/
  ➜  Network: http://192.168.x.x:5173/你的仓库名/
```

在浏览器打开 `http://localhost:5173/你的仓库名/` 。

> 注意路径末尾的 `/你的仓库名/` 不能省，这是 `base` 配置决定的。

### 开发服务器特性

- 改 Markdown 文件 → 页面**自动热更新**，不用重启
- 改 `config.ts` → 通常也会自动重载；若没生效按 `Ctrl+C` 重启
- 按 `Ctrl+C` 停止服务器

### 构建并预览

模拟线上的最终效果：

```sh
npm run build     # 构建
npm run preview   # 预览构建结果
```

**预期结果**：

```
✓ building client + server bundles...
- rendering pages...
build complete in 5.05s.
```

### 提交前的检查清单

```sh
# 1. 构建必须成功（无 error）
npm run build

# 2. 页面数量正常
find .vitepress/dist -name "*.html" | wc -l

# 3. 资源路径带 base 前缀
grep -o 'href="/[^"]*assets[^"]*css"' .vitepress/dist/index.html

# 4. 没有断链
grep -rnoP '\]\(\K[^)#][^)]*' --include=*.md docs/ \
  | while IFS=: read f l t; do
      case "$t" in http*) continue;; esac
      p=$(dirname "$f")/$(echo "$t" | cut -d'#' -f1)
      [ -e "$p" ] || echo "BROKEN: $f:$l -> $t"
    done
```

第 4 步**没有任何输出**就说明没有断链。

---

## 配置 GitHub Actions 自动部署

创建 `.github/workflows/gitpage.yml`：

```yaml
name: Build & Deploy to GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    name: Build
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v7
        with:
          # lastUpdated 需要完整 git 历史才能显示每页真实的更新时间
          fetch-depth: 0

      - name: Install Node.js
        uses: actions/setup-node@v7
        with:
          node-version: 22.x
          cache: npm

      - name: Install NPM packages
        run: npm ci

      - name: Build project
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v5
        with:
          path: .vitepress/dist

  deploy:
    name: Deploy
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

### 这份配置在做什么

| 部分 | 作用 |
|------|------|
| `on.push.branches: [main]` | 只在 `main` 分支有推送时触发 |
| `workflow_dispatch` | 允许在 Actions 页面手动点「Run workflow」触发 |
| `permissions` | 授予写入 Pages 的最小权限 |
| `concurrency` | 多次推送时取消旧的未完成构建，避免发布出旧版本 |
| `npm ci` | 按 `package-lock.json` 精确安装依赖，比 `npm install` 更可复现 |
| `upload-pages-artifact` | 把构建产物交给部署步骤 |
| `deploy-pages` | 官方部署到 GitHub Pages |

> **`npm ci` 需要 `package-lock.json` 存在且与 `package.json` 同步。** 如果你手动改了 `package.json` 的依赖，务必先本地跑一次 `npm install` 提交更新后的 lock 文件，否则 CI 会失败。

> **注意**：本配置用的是 GitHub 官方部署方式，不需要 `gh-pages` 分支，也不需要 Personal Access Token。仓库 Settings → Pages 的 Source 必须选 **GitHub Actions**。

---

## 开启 GitHub Pages

### 1. 推送代码

```sh
git add .
git commit -m "feat: add vitepress documentation site"
git push origin main
```

### 2. 在仓库设置里开启 Pages

进入 **Settings → Pages**：

- **Source** 选择 **GitHub Actions**
- 点击 **Save**

如果页面没有这一项，先确认仓库不是 Private（私有仓库的 GitHub Pages 需要付费方案），或先手动运行一次 workflow 让 Actions 出现。

### 3. 等待部署完成

进入 **Actions** 标签页，找到 "Build & Deploy to GitHub Pages"：

```
✅ Build & Deploy to GitHub Pages
   ├── ✅ Build        （约 1 分钟）
   └── ✅ Deploy       （约 30 秒）
```

点进 Deploy 步骤，展开 "Deploy to GitHub Pages"，里面会显示你的网站地址。

### 4. 访问网站

```
https://你的用户名.github.io/你的仓库名/
```

### 5.（可选）自定义域名

如果你有域名，**Settings → Pages → Custom domain** 填入域名，然后在该域名的 DNS 里添加一条 `CNAME` 记录指向 `你的用户名.github.io`。

在 `docs/public/` 下放一个 `CNAME` 文件（内容为域名），可以让自定义域名在每次构建后依然生效。

---

## 上线后的日常修改流程

这是最常用的部分。**日常只需要改 `docs/` 里的 Markdown 文件。**

### 完整流程

```sh
# 1. 更新本地仓库
git pull origin main

# 2. 创建分支（如果 main 是受保护分支）
git checkout -b update/my-docs

# 3. 编辑文档
vim docs/guide/getting-started.md

# 4. 本地预览确认
npm run dev

# 5. 提交
git add docs/
git commit -m "update: 完善入门指南的说明"

# 6. 推送分支
git push origin update/my-docs

# 7. 在 GitHub 上开 Pull Request，等合并
```

合并到 `main` 后，Actions 自动重新构建部署，约 1-2 分钟后线上更新。

### 如果 main 不是受保护分支

可以直接：

```sh
git add docs/
git commit -m "update: 完善入门指南的说明"
git push origin main
```

### 常见修改场景速查

| 我想做什么 | 改哪里 |
|------------|--------|
| 修改某篇教程内容 | `docs/xxx/yyy.md`（英文）和 `docs/zh/xxx/yyy.md`（中文） |
| 新增一篇教程 | 在 `docs/` 和 `docs/zh/` 下各新建一个 `.md`，然后在 `.vitepress/config.ts` 的页面列表里加一条 |
| 调整侧边栏顺序 | `.vitepress/config.ts` 的页面列表 |
| 调整顶部导航 | `.vitepress/config.ts` 的 `nav` 函数 |
| 改网站标题/描述 | `.vitepress/config.ts` 的 `title` / `description` |
| 改主色调 | `.vitepress/theme/styles/vars.css` 的 `--vp-c-brand` |
| 改首页 hero 文案 | `docs/index.md` 和 `docs/zh/index.md` 的 frontmatter |
| 换 logo | 替换 `docs/public/logo.svg` |
| 加一张图片 | 放进 `docs/public/`，Markdown 里写 `![说明](/图片名.png)` |

### 新增一篇文档的完整例子

假设要新增 `docs/guide/deploy.md`：

**第 1 步**：创建文件

```sh
cat > docs/guide/deploy.md << 'EOF'
# 部署指南

这里写正文。

## 前置条件

- 条件一
- 条件二
EOF
```

**第 2 步**：在 `.vitepress/config.ts` 的 `sidebar` 里加一条

```ts
{
  text: '指南',
  collapsed: false,
  items: [
    { text: '入门', link: '/guide/getting-started' },
    { text: '进阶', link: '/guide/advanced' },
    { text: '部署', link: '/guide/deploy' },   // ← 新增
  ],
},
```

> **忘记第 2 步会怎样？** 页面能访问（直接输入 URL），但侧边栏里没有入口，读者发现不了。所以这一步不能省。

**第 3 步**：预览确认，然后提交。

---

## 常见问题排查

### 1. 线上页面白屏，浏览器控制台报 404

**原因**：`base` 配置不对。

**诊断**：本地构建后看资源路径

```sh
grep -o 'href="/[^"]*assets[^"]*css"' .vitepress/dist/index.html
```

如果输出是 `href="/assets/style.css"`（缺少仓库名），说明 `base` 没生效。

**修复**：确认 `.vitepress/config.ts` 里写了正确的仓库名：

```ts
base: '/你的仓库名/',
```

### 2. 本地 `localhost:5173` 打不开

先确认终端里 VitePress 输出的地址。可能是：

- 端口被占用 → 换端口：`npm run dev -- --port 5174`
- 浏览器强制走 HTTPS → 试试 `http://127.0.0.1:5173/你的仓库名/`
- 在容器/WSL 里 → 用 `Network:` 那行的地址从宿主机访问

### 3. 构建报 `dead link(s) found`

**原因**：Markdown 里有个链接指向不存在的文件。

**诊断**：构建输出会直接告诉你是哪个文件的哪一行，例如：

```
(!) Found dead link ./setup-dev-env.sh in file guide/xxx.md
```

**修复**：
- 链接到非 Markdown 文件（`.sh`/`.py`）→ 改用 GitHub 绝对链接
- 链接路径写错 → 改成正确的相对路径

### 4. 构建报 `The language 'xxx' is not loaded`

**原因**：代码块标注了 VitePress 不支持的语言。

**修复**：换成受支持的标注（见前文表格），或去掉标注。

### 5. CI 报 `npm ci` 失败

**原因**：`package-lock.json` 与 `package.json` 不同步。

**修复**：本地执行并提交更新后的 lock 文件。

```sh
npm install
git add package-lock.json
git commit -m "chore: update lock file"
```

### 6. CI 构建成功但网站没更新

依次检查：

1. 你的提交是否真的合并进了 `main`（看 Actions 触发的是哪个 commit）
2. 部署步骤是否成功（点进 Deploy 看日志）
3. 浏览器缓存 → 强制刷新 `Ctrl+Shift+R`

### 7. Actions 页面根本没有 Build & Deploy 这个 workflow

**原因**：workflow 文件没被识别。

**检查**：

```sh
# 确认文件路径正确（注意是 .github/workflows/ 不是 github/workflows）
ls -la .github/workflows/

# 确认 YAML 语法正确（缩进不能错）
cat .github/workflows/gitpage.yml
```

另外确认文件确实已推送到远程：

```sh
git status
git log --oneline -1
```

### 8. 侧边栏加了新条目但页面里没有

**原因**：`link` 写错了，或者漏了前导斜杠。

**检查**：链接必须对应实际文件路径去掉 `.md`，且以 `/` 开头。

```ts
{ text: '部署', link: '/guide/deploy' }   // ✅ 对应 docs/guide/deploy.md
{ text: '部署', link: 'guide/deploy' }    // ❌ 缺前导斜杠
{ text: '部署', link: '/guide/deploy.md' } // ❌ 不要带 .md
```

### 9. 搜索功能搜不到内容

VitePress 本地搜索在**构建时**生成索引，所以：

- 新增文档后要重新 `npm run dev`（或重启）才会进索引
- 索引默认收录标题和正文，确认标题不是纯图片或纯符号

---

## 速查表

### 常用命令

| 命令 | 作用 |
|------|------|
| `npm install` | 安装依赖（改了 `package.json` 后执行） |
| `npm run dev` | 启动本地预览服务器 |
| `npm run build` | 构建静态网站 |
| `npm run preview` | 预览构建结果 |
| `npm ci` | 按 lock 文件精确安装（CI 用） |

### 文件位置速查

| 我要改… | 文件 |
|---------|------|
| 教程正文 | `docs/**/*.md`（英文）和 `docs/zh/**/*.md`（中文） |
| 首页 | `docs/index.md` 和 `docs/zh/index.md` |
| 导航 / 侧边栏 / 搜索 / 标题 | `.vitepress/config.ts` |
| 配色 | `.vitepress/theme/styles/vars.css` |
| Logo / 图片 | `docs/public/` |
| 自动化部署 | `.github/workflows/gitpage.yml` |
| 忽略文件 | `.gitignore` |

### 关键概念

| 概念 | 说明 |
|------|------|
| `base` | 站点部署路径，必须是 `/仓库名/`，配错会白屏 |
| `srcDir` | Markdown 源目录，本项目是 `docs` |
| `locales` | 每种语言一项；默认语言（`root`）是英文，`zh` 放在 `/zh/` 下 |
| frontmatter | 文件开头的 `---` 块，用于配置首页/页面元信息 |
| 死链 | 指向不存在文件的链接，会导致构建失败 |
| `npm ci` | CI 中按 lock 文件安装依赖，可复现 |

---

## 相关链接

- [VitePress 官方文档](https://vitepress.dev/)
- [VitePress 配置参考](https://vitepress.dev/reference/site-config)
- [VitePress 国际化](https://vitepress.dev/zh/guide/i18n)
- [GitHub Pages 官方文档](https://docs.github.com/en/pages)
- [GitHub Actions 文档](https://docs.github.com/en/actions)
- [Markdown 语法参考](https://www.markdownguide.org/basic-syntax/)
