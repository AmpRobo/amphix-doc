import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'Beginner Developer Tutorial',
  description: 'Step-by-step guides for development setup on Ubuntu, embedded targets, and common tooling',
  lang: 'zh-CN',
  srcDir: 'docs',
  // GitHub Pages project site is served from https://<org>.github.io/<repo>/
  base: '/beginner_developer_tutorial/',

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#3b82f6' }],
    ['meta', { property: 'og:title', content: 'Beginner Developer Tutorial' }],
    ['meta', { property: 'og:description', content: 'Step-by-step guides for development setup on Ubuntu, embedded targets, and common tooling.' }],
  ],

  markdown: {
    lineNumbers: true,
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/logo.svg',
    nav: [
      { text: 'Ubuntu', link: '/ubuntu_setup/ubuntu_setup' },
      { text: 'Embedded', link: '/embedded_hardware/nuttx_driver_porting_guide' },
      { text: 'Server', link: '/server_and_container/nas_setup' },
      { text: 'Tools', link: '/dev_tools/git' },
      {
        text: 'More',
        items: [
          { text: 'Contributing Guide', link: '/how_to_write_readme' },
          { text: 'How to Build This Website', link: '/how_to_build_website' },
          { text: 'Source on GitHub', link: 'https://github.com/AmpRobo/beginner_developer_tutorial' },
        ],
      },
    ],

    sidebar: [
      {
        text: 'Ubuntu Setup',
        collapsed: false,
        items: [
          { text: 'Overview', link: '/ubuntu_setup/ubuntu_setup' },
          { text: 'Environment Setup', link: '/ubuntu_setup/ubuntu_environment_setup' },
          { text: 'YOLO Environment', link: '/ubuntu_setup/yolo_environment' },
        ],
      },
      {
        text: 'Embedded Hardware',
        collapsed: false,
        items: [
          { text: 'NuttX Driver Porting Guide', link: '/embedded_hardware/nuttx_driver_porting_guide' },
          { text: 'NuttX Notes', link: '/embedded_hardware/nuttx' },
          { text: 'NVIDIA Jetson Orin NX', link: '/embedded_hardware/nvidia_jetson' },
          { text: 'Radxa SBC', link: '/embedded_hardware/radxa' },
          { text: 'ROS 2', link: '/embedded_hardware/ros2' },
          { text: 'Intel RealSense', link: '/embedded_hardware/realsense' },
          { text: 'Pinocchio', link: '/embedded_hardware/pinocchio' },
        ],
      },
      {
        text: 'Server & Container',
        collapsed: false,
        items: [
          { text: 'NAS Setup', link: '/server_and_container/nas_setup' },
          { text: 'RobotCAD with Docker', link: '/server_and_container/robotcad_ubuntu_docker_setup' },
        ],
      },
      {
        text: 'Dev Tools',
        collapsed: false,
        items: [
          { text: 'Git', link: '/dev_tools/git' },
          { text: 'clang-format', link: '/dev_tools/clang_format_usage' },
          { text: 'VS Code', link: '/dev_tools/vscode' },
          { text: 'Ubuntu Program Tools', link: '/dev_tools/ubuntu_program_tools' },
          { text: 'Remote Desktop', link: '/dev_tools/remote_desktop' },
          { text: 'Windows Program Tools', link: '/dev_tools/windows_program_tools' },
          { text: 'Website Development', link: '/dev_tools/website_development' },
        ],
      },
      {
        text: 'Contributing',
        collapsed: false,
        items: [
          { text: 'How to Write README', link: '/how_to_write_readme' },
          { text: 'How to Build This Website', link: '/how_to_build_website' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/AmpRobo/beginner_developer_tutorial' },
    ],

    // Local search — no external service required, works offline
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

    outline: [2, 3],
    lastUpdated: true,
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  },
})
