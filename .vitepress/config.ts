import { defineConfig, type DefaultTheme } from 'vitepress'

// https://vitepress.dev/reference/site-config
//
// Bilingual site:
//   - English (default)  → docs/**/*.md       served at /
//   - Simplified Chinese → docs/zh/**/*.md    served at /zh/
// Both locales share the same relative page paths, so the language switcher
// can jump between matching pages.

const GITHUB_URL = 'https://github.com/AmpRobo/amphix-doc'

// ---------------------------------------------------------------------------
// Navigation and sidebar, built once per locale from the same page list
// ---------------------------------------------------------------------------

type Labels = {
  nav: { eco: string; docs: string; tutorials: string; more: string }
  more: { contributing: string; buildSite: string; source: string }
  groups: { ubuntu: string; embedded: string; server: string; tools: string; contributing: string }
  pages: Record<string, string>
}

const en: Labels = {
  nav: { eco: 'Ecosystem', docs: 'Developer Docs', tutorials: 'Tutorials', more: 'More' },
  more: {
    contributing: 'Contributing Guide',
    buildSite: 'How to Build This Website',
    source: 'Source on GitHub',
  },
  groups: {
    ubuntu: 'Ubuntu Setup',
    embedded: 'Embedded Hardware',
    server: 'Server & Container',
    tools: 'Dev Tools',
    contributing: 'Contributing',
  },
  pages: {
    'ubuntu_setup/ubuntu_setup': 'Overview',
    'ubuntu_setup/ubuntu_environment_setup': 'Environment Setup',
    'ubuntu_setup/yolo_environment': 'YOLO Environment',
    'embedded_hardware/nuttx_driver_porting_guide': 'NuttX Driver Porting Guide',
    'embedded_hardware/nuttx': 'NuttX Notes',
    'embedded_hardware/nvidia_jetson': 'NVIDIA Jetson Orin NX',
    'embedded_hardware/radxa': 'Radxa SBC',
    'embedded_hardware/ros2': 'ROS 2',
    'embedded_hardware/realsense': 'Intel RealSense',
    'embedded_hardware/pinocchio': 'Pinocchio',
    'server_and_container/nas_setup': 'NAS Setup',
    'server_and_container/robotcad_ubuntu_docker_setup': 'RobotCAD with Docker',
    'dev_tools/git': 'Git',
    'dev_tools/clang_format_usage': 'clang-format',
    'dev_tools/vscode': 'VS Code',
    'dev_tools/ubuntu_program_tools': 'Ubuntu Program Tools',
    'dev_tools/remote_desktop': 'Remote Desktop',
    'dev_tools/windows_program_tools': 'Windows Program Tools',
    'dev_tools/website_development': 'Website Development',
    how_to_write_readme: 'How to Write README',
    how_to_build_website: 'How to Build This Website',
  },
}

const zh: Labels = {
  nav: { eco: '生态', docs: '开发者文档', tutorials: '教程', more: '更多' },
  more: {
    contributing: '贡献指南',
    buildSite: '如何搭建本网站',
    source: 'GitHub 源码',
  },
  groups: {
    ubuntu: 'Ubuntu 环境搭建',
    embedded: '嵌入式硬件',
    server: '服务器与容器',
    tools: '开发工具',
    contributing: '贡献与写作',
  },
  pages: {
    'ubuntu_setup/ubuntu_setup': '概览',
    'ubuntu_setup/ubuntu_environment_setup': '环境配置',
    'ubuntu_setup/yolo_environment': 'YOLO 环境',
    'embedded_hardware/nuttx_driver_porting_guide': 'NuttX 驱动移植指南',
    'embedded_hardware/nuttx': 'NuttX 笔记',
    'embedded_hardware/nvidia_jetson': 'NVIDIA Jetson Orin NX',
    'embedded_hardware/radxa': 'Radxa 单板计算机',
    'embedded_hardware/ros2': 'ROS 2',
    'embedded_hardware/realsense': 'Intel RealSense',
    'embedded_hardware/pinocchio': 'Pinocchio',
    'server_and_container/nas_setup': 'NAS 搭建',
    'server_and_container/robotcad_ubuntu_docker_setup': '用 Docker 运行 RobotCAD',
    'dev_tools/git': 'Git',
    'dev_tools/clang_format_usage': 'clang-format',
    'dev_tools/vscode': 'VS Code',
    'dev_tools/ubuntu_program_tools': 'Ubuntu 常用软件',
    'dev_tools/remote_desktop': '远程桌面',
    'dev_tools/windows_program_tools': 'Windows 常用软件',
    'dev_tools/website_development': '网站开发',
    how_to_write_readme: '如何编写 README',
    how_to_build_website: '如何搭建本网站',
  },
}

// Page order inside each sidebar group. Every page listed here must exist
// both at docs/<path>.md and docs/zh/<path>.md.
const groups = {
  ubuntu: [
    'ubuntu_setup/ubuntu_setup',
    'ubuntu_setup/ubuntu_environment_setup',
    'ubuntu_setup/yolo_environment',
  ],
  embedded: [
    'embedded_hardware/nuttx_driver_porting_guide',
    'embedded_hardware/nuttx',
    'embedded_hardware/nvidia_jetson',
    'embedded_hardware/radxa',
    'embedded_hardware/ros2',
    'embedded_hardware/realsense',
    'embedded_hardware/pinocchio',
  ],
  server: [
    'server_and_container/nas_setup',
    'server_and_container/robotcad_ubuntu_docker_setup',
  ],
  tools: [
    'dev_tools/git',
    'dev_tools/clang_format_usage',
    'dev_tools/vscode',
    'dev_tools/ubuntu_program_tools',
    'dev_tools/remote_desktop',
    'dev_tools/windows_program_tools',
    'dev_tools/website_development',
  ],
  contributing: ['how_to_write_readme', 'how_to_build_website'],
} as const

// The four AmphiX projects; each has a card with this id on the home page.
const ecosystem = [
  ['Robo', 'robo'],
  ['Sim', 'sim'],
  ['Forge', 'forge'],
  ['Embedded', 'embedded'],
] as const

// The nav bar follows the home page: the ecosystem, its four projects, then
// every tutorial under one "Developer Docs" menu.
function nav(l: Labels, prefix: string): DefaultTheme.NavItem[] {
  const first = (key: keyof typeof groups) => `${prefix}/${groups[key][0]}`
  return [
    { text: l.nav.eco, link: `${prefix}/#eco` },
    ...ecosystem.map(([text, id]) => ({ text, link: `${prefix}/#${id}` })),
    {
      text: l.nav.docs,
      // Highlight the menu on every tutorial page
      activeMatch: `^${prefix}/(ubuntu_setup|embedded_hardware|server_and_container|dev_tools|how_to_)`,
      items: [
        {
          text: l.nav.tutorials,
          items: [
            { text: l.groups.ubuntu, link: first('ubuntu') },
            { text: l.groups.embedded, link: first('embedded') },
            { text: l.groups.server, link: first('server') },
            { text: l.groups.tools, link: first('tools') },
          ],
        },
        {
          text: l.nav.more,
          items: [
            { text: l.more.contributing, link: `${prefix}/how_to_write_readme` },
            { text: l.more.buildSite, link: `${prefix}/how_to_build_website` },
            { text: l.more.source, link: GITHUB_URL },
          ],
        },
      ],
    },
  ]
}

function sidebar(l: Labels, prefix: string): DefaultTheme.SidebarItem[] {
  return (Object.keys(groups) as (keyof typeof groups)[]).map((key) => ({
    text: l.groups[key],
    collapsed: false,
    items: groups[key].map((page) => ({ text: l.pages[page], link: `${prefix}/${page}` })),
  }))
}

// ---------------------------------------------------------------------------
// Site config
// ---------------------------------------------------------------------------

export default defineConfig({
  title: 'Amphix-Doc',
  srcDir: 'docs',
  // GitHub Pages project site is served from https://<org>.github.io/<repo>/
  base: '/amphix-doc/',

  head: [
    // Paths in head are not prefixed with base automatically, so add the repo name by hand
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/amphix-doc/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#3b82f6' }],
    // Display face for the home page headings (AmphixHome.vue); falls back to the theme font offline
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap' },
    ],
    ['meta', { property: 'og:title', content: 'Amphix-Doc' }],
    ['meta', { property: 'og:description', content: 'Step-by-step guides for development setup on Ubuntu, embedded targets, and common tooling.' }],
  ],

  markdown: {
    lineNumbers: true,
  },

  // Show "Last updated" on each page (needs full git history in CI: fetch-depth: 0)
  lastUpdated: true,

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      description: 'Step-by-step guides for development setup on Ubuntu, embedded targets, and common tooling',
      themeConfig: {
        nav: nav(en, ''),
        sidebar: sidebar(en, ''),
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        lastUpdated: { text: 'Last updated' },
      },
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      description: 'Ubuntu、嵌入式与常用工具的开发环境搭建 step-by-step 教程',
      themeConfig: {
        nav: nav(zh, '/zh'),
        sidebar: sidebar(zh, '/zh'),
        outline: { level: [2, 3], label: '本页目录' },
        docFooter: { prev: '上一篇', next: '下一篇' },
        lastUpdated: { text: '最后更新于' },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '主题',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        langMenuLabel: '切换语言',
        skipToContentLabel: '跳到正文',
        notFound: {
          title: '页面未找到',
          quote: '你要找的页面不存在，可能已被移动或删除。',
          linkLabel: '返回首页',
          linkText: '返回首页',
        },
      },
    },
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/logo.svg',

    socialLinks: [{ icon: 'github', link: GITHUB_URL }],

    // Local search: no external service required, works offline.
    // VitePress builds a separate index per locale; only the UI strings need translating.
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            // MiniSearch splits on spaces and punctuation only, so a Chinese sentence
            // would become one huge token and words inside it could not be found.
            // Split CJK runs into overlapping 2-character tokens instead (e.g.
            // 配置固态硬盘 → 配置 置固 固态 态硬 硬盘), so a query like 固态硬盘 matches.
            // VitePress serializes this function to the browser, so it must be a
            // self-contained arrow function (no outside variables).
            tokenize: (text: string) => {
              const cjk = /[㐀-鿿豈-﫿]+|[^㐀-鿿豈-﫿]+/g
              const tokens: string[] = []
              for (const word of text.split(/[\n\r\p{Z}\p{P}]+/u)) {
                for (const run of word.match(cjk) ?? []) {
                  if (!/[㐀-鿿豈-﫿]/.test(run) || run.length === 1) {
                    tokens.push(run)
                  } else {
                    for (let i = 0; i < run.length - 1; i++) tokens.push(run.slice(i, i + 2))
                  }
                }
              }
              return tokens
            },
          },
        },
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Search', buttonAriaLabel: 'Search docs' },
            },
          },
          zh: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '清除查询条件',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有找到相关结果',
                footer: {
                  selectText: '选择',
                  selectKeyAriaLabel: '回车',
                  navigateText: '切换',
                  navigateUpKeyAriaLabel: '上方向键',
                  navigateDownKeyAriaLabel: '下方向键',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'Esc',
                },
              },
            },
          },
        },
      },
    },
  },
})
