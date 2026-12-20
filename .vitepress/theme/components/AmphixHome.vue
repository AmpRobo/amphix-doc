<script setup lang="ts">
// The AmphiX ecosystem home page (docs/index.md and docs/zh/index.md).
// All copy lives in COPY below, one entry per locale; the template only reads `t`.
import { computed, defineComponent, h, ref } from 'vue'
import { useData, withBase } from 'vitepress'

type ProductId = 'robo' | 'sim' | 'forge' | 'embedded'

const GITHUB = 'https://github.com/AmpRobo'

const { lang } = useData()
const isZh = computed(() => lang.value === 'zh-CN')
const prefix = computed(() => (isZh.value ? '/zh' : ''))

/** A link to a docs page in the current locale, e.g. page('dev_tools/git'). */
const page = (path: string) => withBase(`${prefix.value}/${path}.html`)

const REPOS: Record<ProductId, string> = {
  robo: 'amphix_robo',
  sim: 'amphix_sim',
  forge: 'amphix_forge',
  embedded: 'asr_sdm_zephyr',
}

const COPY = {
  en: {
    eyebrow: 'General-Purpose Robotics · Open Ecosystem',
    subtitle: ['From simulation to real robots,', 'one ecosystem for general-purpose robotics'],
    lead:
      'Bound together by ROS 2, AmphiX links the robot software stack, an all-scenario simulator and a robot workbench into one development pipeline: validate in simulation, run on the robot, observe from the workbench.',
    cta: { start: 'Get Started', explore: 'Explore the Ecosystem' },
    meta: ['Ubuntu 24.04', 'ROS 2 Jazzy', 'One setup script per project'],
    diagram: {
      label:
        'The AmphiX ecosystem: AmphiX in the center, connected to Sim and Robo over ROS 2, to Embedded through drivers and firmware, and to Forge through an MQTT bridge',
      ros: 'ROS 2 topics / services',
      firmware: 'Drivers / firmware',
      mqtt: 'MQTT bridge',
    },
    nodes: { sim: 'All-scenario sim', robo: 'Robot software', embedded: 'Embedded HW & SW', forge: 'Robot workbench' },
    eco: {
      kicker: '01 / Ecosystem',
      title: 'One ecosystem, the whole development pipeline',
      lead: 'Four projects share ROS 2 Jazzy as their common interface. From MCU firmware to the desktop workbench, each covers one stretch of the pipeline: use them on their own, or combine them into a complete workflow.',
      repo: 'View repository →',
      credit: 'AmphiX Sim is based on Stonefish and stonefish_ros2 by Patryk Cieślak.',
    },
    products: {
      robo: {
        role: 'ROS 2 software stack for general-purpose robots',
        status: 'In development',
        desc: 'A ROS 2 workspace for general-purpose robots: perception, visual-inertial navigation, dynamics and GPU inference, running on the real robot.',
        points: ['colcon workspace with partial builds per module', 'CUDA 13.4 · TensorRT · OpenCV with CUDA', 'Pinocchio dynamics · VINS visual-inertial navigation'],
        tags: ['C++', 'ROS 2 Jazzy', 'NVIDIA', 'Slint'],
      },
      sim: {
        role: 'All-scenario robot simulator',
        status: 'ROS 2 interface',
        desc: 'Built on the Bullet physics engine, covering the atmosphere, the water surface and underwater, with real-time OpenGL rendering and a native ROS 2 interface.',
        points: ['Bundled BlueROV2, BlueBoat and wind-farm scenarios', 'XML scenario files for your own environments and vehicles', 'Console mode when no GPU is available'],
        tags: ['C++', 'Bullet', 'OpenGL 4.3', 'ROS 2'],
      },
      forge: {
        role: 'Robot workbench',
        status: 'v0.1.0',
        desc: 'A desktop workbench for connecting to, monitoring and commanding AmphiX robots; the same UI also runs as a web app. ROS 2 robots connect through an MQTT bridge.',
        points: ['Live telemetry, joint charts and log streams', 'Finds robots on the LAN by UDP broadcast', 'Picks provisioning scripts and runs them remotely'],
        tags: ['Electron', 'React', 'TypeScript', 'MQTT'],
      },
      embedded: {
        role: 'Embedded hardware & software',
        status: 'Consolidating',
        desc: 'The embedded layer on the robot: MCU firmware, onboard computers, underwater positioning and sensors, bringing hardware into ROS 2 reliably.',
        points: ['Zephyr firmware: drive unit (XIAO RP2350) · Dynamixel RS-485 driver', 'Raspi²USBL underwater acoustic positioning · Jetson / Radxa onboard computers', 'c-periphery peripheral I/O · WireViz harness drawings and BOM'],
        tags: ['C', 'Zephyr RTOS', 'RP2350', 'Raspberry Pi', 'Jetson'],
      },
    },
    flow: {
      kicker: '02 / Workflow',
      title: 'Validate in simulation, run on the robot, observe from the workbench',
      all: 'All projects',
      steps: [
        ['Set up', "Run each repository's setup script for a shared Ubuntu 24.04 + ROS 2 Jazzy baseline."],
        ['Validate in sim', 'Tune control and perception algorithms across simulated scenarios.'],
        ['Bring up hardware', 'Flash Zephyr firmware and configure onboard computers and sensors, bringing hardware into ROS 2 through drivers.'],
        ['Deploy', 'Build the same ROS 2 nodes and deploy them on the robot.'],
        ['Operate', 'Watch telemetry and logs over MQTT, and send scripts and commands to the robot.'],
      ],
      loop: 'Issues found in the field go back to AmphiX Sim with their logs and data, to be reproduced, fixed and deployed again.',
    },
    quick: {
      kicker: '03 / Quick start',
      title: 'Up and running in five commands',
      lead: 'Every project ships a one-step setup script (setup-dev-env.sh / install_zephyr.py) that installs what it needs: clone it, and a few commands later it runs.',
      req: 'Requirements',
      tablist: 'Choose a project',
      reqs: {
        robo: 'Ubuntu 24.04 · ROS 2 Jazzy · x86_64 for the NVIDIA role',
        sim: 'Ubuntu 24.04 · ROS 2 Jazzy · a GPU with OpenGL 4.3+',
        forge: 'Node.js 22+ · Ubuntu / Fedora / macOS',
        embedded: 'Ubuntu 24.04 · Python 3 · Zephyr SDK installed by the script',
      },
      desktop: '# desktop',
      web: '# web',
    },
    docs: {
      kicker: '04 / Developer docs',
      title: 'Set up your dev environment from scratch',
      lead: 'The general tutorials behind the ecosystem: OS, embedded, servers and everyday tools, step by step.',
      all: 'All docs →',
      cards: [
        ['Ubuntu Setup', 'OS install, Git, CUDA, PyTorch, YOLO and a one-shot init script.', 'ubuntu_setup/ubuntu_setup'],
        ['Embedded & RTOS', 'NuttX driver porting, Jetson Orin NX, Radxa, RealSense.', 'embedded_hardware/nuttx_driver_porting_guide'],
        ['Robotics Libraries', 'Building ROS 2 Jazzy, Pinocchio and librealsense from source.', 'embedded_hardware/ros2'],
        ['Server & Container', 'NAS setup, Docker / Compose, RobotCAD in a container.', 'server_and_container/nas_setup'],
        ['Dev Tools', 'Git conventions, VS Code, clang-format, remote desktop.', 'dev_tools/git'],
      ],
    },
    footer: {
      tagline: 'AmphiX: an open ecosystem for general-purpose robotics.',
      eco: 'Ecosystem',
      docs: 'Docs',
      community: 'Community',
      quick: 'Quick start',
      devDocs: 'Developer docs',
      contributing: 'Contributing guide',
      website: 'Website',
    },
  },
  zh: {
    eyebrow: 'General-Purpose Robotics · 开源生态',
    subtitle: ['从仿真到真机，', '一套通用机器人研发生态'],
    lead: 'AmphiX 以 ROS 2 为纽带，把通用机器人的软件栈、全场景仿真器和机器人工作台连成一条完整的研发链路：在仿真里验证，在真机上运行，用工作台观察。',
    cta: { start: '快速开始', explore: '浏览生态' },
    meta: ['Ubuntu 24.04', 'ROS 2 Jazzy', '一条 setup-dev-env.sh 搭好环境'],
    diagram: {
      label: 'AmphiX 生态结构：AmphiX 居中，经 ROS 2 连接 Sim 与 Robo，经驱动与固件连接 Embedded，经 MQTT 桥接连接 Forge',
      ros: 'ROS 2 话题 / 服务',
      firmware: '驱动 / 固件',
      mqtt: 'MQTT 桥接',
    },
    nodes: { sim: '全场景仿真', robo: '通用机器人真机', embedded: '嵌入式软硬件', forge: '机器人工作台' },
    eco: {
      kicker: '01 / 生态组成',
      title: '一个生态，打通研发全链路',
      lead: '四个方向以 ROS 2 Jazzy 为共同接口，从芯片固件到上位工作台，各自负责研发链路上的一段，可以单独使用，也能组合成完整工作流。',
      repo: '查看仓库 →',
      credit: 'AmphiX Sim 基于 Patryk Cieślak 的 Stonefish 与 stonefish_ros2。',
    },
    products: {
      robo: {
        role: '通用机器人 ROS 2 软件栈',
        status: '开发中',
        desc: '面向通用机器人的 ROS 2 工作区：感知、视觉惯性导航、动力学与 GPU 推理，直接跑在真机上。',
        points: ['colcon 工作区，支持按模块部分构建', 'CUDA 13.4 · TensorRT · CUDA 版 OpenCV', 'Pinocchio 动力学 · VINS 视觉惯性导航'],
        tags: ['C++', 'ROS 2 Jazzy', 'NVIDIA', 'Slint'],
      },
      sim: {
        role: '全场景机器人仿真器',
        status: 'ROS 2 接口',
        desc: '基于 Bullet 物理引擎，覆盖大气、水面与水下等多种环境，OpenGL 实时渲染，原生 ROS 2 接口。',
        points: ['内置 BlueROV2、BlueBoat、风电场等场景', 'XML 场景文件，自定义你的环境与载具', '无 GPU 时可用控制台模式运行'],
        tags: ['C++', 'Bullet', 'OpenGL 4.3', 'ROS 2'],
      },
      forge: {
        role: '机器人工作台',
        status: 'v0.1.0',
        desc: '连接、监控和指挥 AmphiX 机器人的桌面工作台，同一套界面也能作为 Web 应用运行；ROS 2 机器人经 MQTT 桥接接入。',
        points: ['实时遥测、关节曲线与日志流', '局域网 UDP 广播自动发现机器人', '选择并远程执行部署脚本'],
        tags: ['Electron', 'React', 'TypeScript', 'MQTT'],
      },
      embedded: {
        role: '嵌入式软硬件',
        status: '整合中',
        desc: '机器人身上的嵌入式一层：MCU 固件、机载计算机、水下定位与各类传感器，把硬件稳定地接进 ROS 2。',
        points: ['Zephyr 固件：驱动单元（XIAO RP2350）· Dynamixel RS-485 驱动', 'Raspi²USBL 水下声学定位 · Jetson / Radxa 机载计算机', 'c-periphery 外设 I/O · WireViz 线束图纸与 BOM'],
        tags: ['C', 'Zephyr RTOS', 'RP2350', 'Raspberry Pi', 'Jetson'],
      },
    },
    flow: {
      kicker: '02 / 研发闭环',
      title: '在仿真里验证，在真机上运行，用工作台观察',
      all: '全部项目',
      steps: [
        ['搭建环境', '运行各仓库自带的环境脚本，统一 Ubuntu 24.04 + ROS 2 Jazzy 基线。'],
        ['仿真验证', '在各类仿真场景里调试控制与感知算法。'],
        ['硬件接入', '烧录 Zephyr 固件，配置机载计算机与传感器，让硬件经驱动接入 ROS 2。'],
        ['真机部署', '同一套 ROS 2 节点编译部署到机器人上运行。'],
        ['监控运维', '通过 MQTT 查看遥测与日志，向机器人下发脚本和指令。'],
      ],
      loop: '现场发现的问题，带着日志和数据回到 AmphiX Sim 里复现、修复，再部署回真机。',
    },
    quick: {
      kicker: '03 / 快速开始',
      title: '五行命令，跑起来',
      lead: '每个项目都自带一键环境脚本（setup-dev-env.sh / install_zephyr.py），按需安装依赖，克隆后几行命令就能跑起来。',
      req: '环境要求',
      tablist: '选择项目',
      reqs: {
        robo: 'Ubuntu 24.04 · ROS 2 Jazzy · NVIDIA 角色需 x86_64',
        sim: 'Ubuntu 24.04 · ROS 2 Jazzy · 支持 OpenGL 4.3+ 的 GPU',
        forge: 'Node.js 22+ · Ubuntu / Fedora / macOS',
        embedded: 'Ubuntu 24.04 · Python 3 · Zephyr SDK 由脚本自动安装',
      },
      desktop: '# 桌面版',
      web: '# Web 版',
    },
    docs: {
      kicker: '04 / 开发者文档',
      title: '从零搭好开发环境',
      lead: '生态背后的通用教程：系统、嵌入式、服务器与日常工具，一步一步来。',
      all: '全部文档 →',
      cards: [
        ['Ubuntu 环境搭建', '系统安装、Git、CUDA、PyTorch、YOLO 与一键初始化脚本。', 'ubuntu_setup/ubuntu_setup'],
        ['嵌入式与 RTOS', 'NuttX 驱动移植、Jetson Orin NX、Radxa、RealSense。', 'embedded_hardware/nuttx_driver_porting_guide'],
        ['机器人库', 'ROS 2 Jazzy、Pinocchio、librealsense 源码编译。', 'embedded_hardware/ros2'],
        ['服务器与容器', 'NAS 搭建、Docker / Compose、容器中运行 RobotCAD。', 'server_and_container/nas_setup'],
        ['开发工具', 'Git 规范、VS Code、clang-format、远程桌面。', 'dev_tools/git'],
      ],
    },
    footer: {
      tagline: 'AmphiX：开源通用机器人生态。',
      eco: '生态',
      docs: '文档',
      community: '社区',
      quick: '快速开始',
      devDocs: '开发者文档',
      contributing: '贡献指南',
      website: '官网',
    },
  },
}

const t = computed(() => (isZh.value ? COPY.zh : COPY.en))

// Stroke icons for the four projects, drawn in currentColor.
const ICONS: Record<ProductId, string[]> = {
  robo: ['M2 14c2.2-5 4.4-5 6.6 0s4.4 5 6.6 0 4.4-5 6.6 0', 'M21.9 9.5a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0z'],
  sim: ['M2 7c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 12c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 17c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2'],
  forge: ['M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M7 13l3-3 3 2 4-4M9 21h6M12 17v4'],
  embedded: ['M8 6h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z', 'M9.5 9.5h5v5h-5z', 'M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4'],
}

const ProductIcon = defineComponent({
  props: { id: { type: String, required: true }, size: { type: Number, default: 24 } },
  setup(props) {
    return () =>
      h(
        'svg',
        {
          width: props.size,
          height: props.size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 1.8,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'aria-hidden': 'true',
        },
        (ICONS[props.id as ProductId] ?? []).map((d) => h('path', { d })),
      )
  },
})

// Where each project sits in the hero diagram.
const NODES: { id: ProductId; x: string; y: string }[] = [
  { id: 'sim', x: '19%', y: '16%' },
  { id: 'robo', x: '81%', y: '16%' },
  { id: 'embedded', x: '19%', y: '86%' },
  { id: 'forge', x: '81%', y: '86%' },
]

const ORDER: ProductId[] = ['robo', 'sim', 'forge', 'embedded']
const NAMES: Record<ProductId, string> = {
  robo: 'AmphiX Robo',
  sim: 'AmphiX Sim',
  forge: 'AmphiX Forge',
  embedded: 'AmphiX Embedded',
}

const products = computed(() =>
  ORDER.map((id) => ({ id, name: NAMES[id], repo: REPOS[id], url: `${GITHUB}/${REPOS[id]}`, ...t.value.products[id] })),
)

// Workflow steps: which project owns each one (null = all projects).
const STEP_OWNERS: (ProductId | null)[] = [null, 'sim', 'embedded', 'robo', 'forge']
const steps = computed(() =>
  t.value.flow.steps.map(([title, desc], i) => {
    const owner = STEP_OWNERS[i]
    return { n: String(i + 1).padStart(2, '0'), owner, who: owner ? NAMES[owner].replace('AmphiX ', '') : t.value.flow.all, title, desc }
  }),
)

// Quick start: commands per project, taken from each repository's README.
const tab = ref<ProductId>('robo')
const commands = computed<Record<ProductId, { c: string; note?: string }[]>>(() => ({
  robo: [
    { c: 'git clone https://github.com/AmpRobo/amphix_robo.git' },
    { c: 'cd amphix_robo' },
    { c: './setup-dev-env.sh --ros --common' },
    { c: 'colcon build --symlink-install --parallel-workers 2' },
    { c: 'source install/setup.bash' },
  ],
  sim: [
    { c: 'mkdir -p ~/amphix_ws/src && cd ~/amphix_ws/src' },
    { c: 'git clone https://github.com/AmpRobo/amphix_sim.git amphix' },
    { c: './amphix/setup-dev-env.sh' },
    { c: 'cd ~/amphix_ws && colcon build && source install/setup.bash' },
    { c: 'ros2 launch amphix_scenarios scenario.launch.py scenario:=bluerov2_tank.scn' },
  ],
  forge: [
    { c: 'git clone https://github.com/AmpRobo/amphix_forge.git' },
    { c: 'cd amphix_forge' },
    { c: './setup-dev-env.sh -y' },
    { c: 'npm run dev', note: `        ${t.value.quick.desktop}` },
    { c: 'npm run dev:web', note: `    ${t.value.quick.web}` },
  ],
  embedded: [
    { c: 'git clone https://github.com/AmpRobo/asr_sdm_zephyr.git' },
    { c: 'cd asr_sdm_zephyr' },
    { c: 'python3 install_zephyr.py' },
    { c: 'source .venv/bin/activate' },
    { c: 'source zephyr_ws/env.sh' },
  ],
}))

// Arrow keys move between tabs, as the WAI-ARIA tabs pattern expects.
function onTabKey(e: KeyboardEvent) {
  const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (!step) return
  e.preventDefault()
  const next = ORDER[(ORDER.indexOf(tab.value) + step + ORDER.length) % ORDER.length]
  tab.value = next
  ;(document.getElementById(`amx-tab-${next}`) as HTMLElement | null)?.focus()
}
</script>

<template>
  <div class="amx">
    <!-- HERO -->
    <section id="top" class="amx-wrap amx-hero">
      <div class="amx-hero-text">
        <div class="amx-kicker amx-mono">{{ t.eyebrow }}</div>
        <h1 class="amx-disp amx-h1">AmphiX</h1>
        <p class="amx-disp amx-subtitle">{{ t.subtitle[0] }}<br />{{ t.subtitle[1] }}</p>
        <p class="amx-lead">{{ t.lead }}</p>
        <div class="amx-actions">
          <a class="amx-btn amx-btn-brand" href="#quickstart">
            {{ t.cta.start }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a class="amx-btn amx-btn-alt" href="#eco">{{ t.cta.explore }}</a>
          <a class="amx-btn amx-btn-ghost" :href="GITHUB" target="_blank" rel="noreferrer">
            GitHub
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
          </a>
        </div>
        <div class="amx-meta amx-mono">
          <span v-for="m in t.meta" :key="m">{{ m }}</span>
        </div>
      </div>

      <div class="amx-diagram" role="img" :aria-label="t.diagram.label">
        <div class="amx-ring amx-ring-outer" aria-hidden="true" />
        <div class="amx-ring amx-ring-inner" aria-hidden="true" />
        <svg class="amx-lines" viewBox="0 0 560 470" preserveAspectRatio="none" aria-hidden="true">
          <path d="M280 235 L106 75" class="c-sim" />
          <path d="M280 235 L454 75" class="c-robo" />
          <path d="M280 235 L106 404" class="c-embedded" />
          <path d="M280 235 L454 404" class="c-forge" />
        </svg>

        <div class="amx-hub">
          <svg width="40" height="40" viewBox="89 110 340 290" aria-hidden="true">
            <g transform="translate(89 123) scale(0.965)" fill="currentColor">
              <path d="M40.78,179.5c25.55-5.62,33.32-6.89,47.31-6.89,25.78,0,59.4,17.31,67.56,22.96,7.42,5.14,26.21,23.48,63.83,23.48,32.07,0,74.36-32.86,88.55-54.31,1.22-1.84-.85-4.06-2.79-3.02-4.62,2.47-10.36,6.14-17.08,9.85L226.15,3c-.7-1.92-2.65-3.13-4.69-2.99l-79.2,5.42c-.69.05-1.29.5-1.53,1.15l-49.97,137.62c-24.29,6.9-43.54,22.85-52.03,31.66-1.5,1.56-.06,4.1,2.05,3.63ZM185.02,57.04l47.09,128.11c-42.08-3.37-47.2-28.92-82.23-39.6l32.15-88.49c.51-1.39,2.48-1.4,2.99,0Z" />
              <path d="M223.41,246.63c-11.66,3.45-17.9,6.68-36.85,6.54-13.61-.1-39.98-8.49-59.25-19.81-16.65-9.78-29.03-17.76-50.93-17.76-32.84,0-63.36,24.42-75.85,40.2-1.65,2.09.84,4.89,3.11,3.49,12.09-7.47,29.49-18.31,51.97-18.31,19,0,30.68,7.7,45.86,16.3,12.3,6.97,42.85,17.88,69.15,17.88,21.45,0,36.31-4.12,55.23-24.67,1.62-1.76-.15-4.54-2.44-3.86Z" />
              <path d="M343.15,270.83c-11.86-4.84-21.62-13.74-27.59-24.96l-13.4-36.64c-10.01,8.37-16.02,12.57-28.95,20.27-5.31,3.16-15.2,7.92-21.01,10.16l12.91,35.09h61.02l-.08-.22c.27.13.56.22.87.22h15.49c2.25,0,2.83-3.08.75-3.92Z" />
            </g>
          </svg>
          <div class="amx-disp amx-hub-name">AmphiX</div>
          <div class="amx-mono amx-hub-sub">ROS 2 Jazzy</div>
        </div>

        <div class="amx-edge amx-mono c-sim" style="left: 30%; top: 29%">{{ t.diagram.ros }}</div>
        <div class="amx-edge amx-mono c-robo" style="left: 70%; top: 29%">{{ t.diagram.ros }}</div>
        <div class="amx-edge amx-mono c-embedded" style="left: 30%; top: 71%">{{ t.diagram.firmware }}</div>
        <div class="amx-edge amx-mono c-forge" style="left: 70%; top: 71%">{{ t.diagram.mqtt }}</div>

        <a
          v-for="n in NODES"
          :key="n.id"
          :href="`#${n.id}`"
          :class="['amx-node', `c-${n.id}`]"
          :style="{ left: n.x, top: n.y }"
        >
          <span class="amx-icon" aria-hidden="true"><ProductIcon :id="n.id" :size="24" /></span>
          <span class="amx-node-text">
            <span class="amx-disp amx-node-name">{{ NAMES[n.id] }}</span>
            <span class="amx-node-sub">{{ t.nodes[n.id] }}</span>
          </span>
        </a>
      </div>
    </section>

    <!-- 01 ECOSYSTEM -->
    <section id="eco" class="amx-band amx-band-alt">
      <div class="amx-wrap amx-stack">
        <header class="amx-head">
          <div class="amx-kicker amx-mono">{{ t.eco.kicker }}</div>
          <h2 class="amx-disp amx-h2">{{ t.eco.title }}</h2>
          <p class="amx-lead">{{ t.eco.lead }}</p>
        </header>
        <div class="amx-products">
          <article v-for="p in products" :id="p.id" :key="p.id" :class="['amx-card', `c-${p.id}`]">
            <div class="amx-card-top">
              <span class="amx-badge-icon" aria-hidden="true"><ProductIcon :id="p.id" :size="26" /></span>
              <span class="amx-status amx-mono">{{ p.status }}</span>
            </div>
            <div>
              <h3 class="amx-disp amx-card-name">{{ p.name }}</h3>
              <div class="amx-card-role">{{ p.role }}</div>
            </div>
            <p class="amx-card-desc">{{ p.desc }}</p>
            <ul class="amx-points">
              <li v-for="pt in p.points" :key="pt"><span class="amx-dot" aria-hidden="true" />{{ pt }}</li>
            </ul>
            <div class="amx-tags">
              <span v-for="tg in p.tags" :key="tg" class="amx-tag amx-mono">{{ tg }}</span>
            </div>
            <div class="amx-card-foot">
              <a class="amx-card-link" :href="p.url" target="_blank" rel="noreferrer">{{ t.eco.repo }}</a>
              <span class="amx-mono amx-repo">AmpRobo/{{ p.repo }}</span>
            </div>
          </article>
        </div>
        <p class="amx-note">{{ t.eco.credit }}</p>
      </div>
    </section>

    <!-- 02 WORKFLOW -->
    <section class="amx-band">
      <div class="amx-wrap amx-stack">
        <header class="amx-head amx-head-wide">
          <div class="amx-kicker amx-mono">{{ t.flow.kicker }}</div>
          <h2 class="amx-disp amx-h2">{{ t.flow.title }}</h2>
        </header>
        <ol class="amx-steps">
          <li v-for="s in steps" :key="s.n" :class="s.owner ? `c-${s.owner}` : 'c-all'">
            <div class="amx-step-top">
              <span class="amx-mono amx-step-n">{{ s.n }}</span>
              <span class="amx-mono amx-step-who">{{ s.who }}</span>
            </div>
            <h3 class="amx-disp amx-step-title">{{ s.title }}</h3>
            <p class="amx-step-desc">{{ s.desc }}</p>
          </li>
        </ol>
        <p class="amx-loop">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" /></svg>
          <span>{{ t.flow.loop }}</span>
        </p>
      </div>
    </section>

    <!-- 03 QUICK START -->
    <section id="quickstart" class="amx-band amx-band-alt">
      <div class="amx-wrap amx-quick">
        <div class="amx-quick-text">
          <div class="amx-kicker amx-mono">{{ t.quick.kicker }}</div>
          <h2 class="amx-disp amx-h2">{{ t.quick.title }}</h2>
          <p class="amx-lead">{{ t.quick.lead }}</p>
          <div class="amx-req">
            <div class="amx-req-label">{{ t.quick.req }}</div>
            <div class="amx-req-value">{{ t.quick.reqs[tab] }}</div>
          </div>
        </div>
        <div class="amx-term">
          <div class="amx-tabs" role="tablist" :aria-label="t.quick.tablist" @keydown="onTabKey">
            <button
              v-for="id in ORDER"
              :id="`amx-tab-${id}`"
              :key="id"
              type="button"
              role="tab"
              :class="['amx-tab', 'amx-disp', { active: tab === id }]"
              :aria-selected="tab === id"
              aria-controls="amx-tabpanel"
              :tabindex="tab === id ? 0 : -1"
              @click="tab = id"
            >
              {{ NAMES[id] }}
            </button>
          </div>
          <div id="amx-tabpanel" class="amx-code amx-mono" role="tabpanel" :aria-labelledby="`amx-tab-${tab}`" tabindex="0">
            <div v-for="(l, i) in commands[tab]" :key="i" class="amx-code-line">
              <span class="amx-prompt" aria-hidden="true">$ </span><span>{{ l.c }}</span><span v-if="l.note" class="amx-comment">{{ l.note }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 04 DOCS -->
    <section id="docs" class="amx-band">
      <div class="amx-wrap amx-stack">
        <div class="amx-docs-head">
          <header class="amx-head">
            <div class="amx-kicker amx-mono">{{ t.docs.kicker }}</div>
            <h2 class="amx-disp amx-h2">{{ t.docs.title }}</h2>
            <p class="amx-lead">{{ t.docs.lead }}</p>
          </header>
          <a class="amx-accent-link" :href="page('ubuntu_setup/ubuntu_setup')">{{ t.docs.all }}</a>
        </div>
        <div class="amx-docs">
          <a v-for="[title, desc, path] in t.docs.cards" :key="path" class="amx-doc" :href="page(path)">
            <span class="amx-disp amx-doc-title">{{ title }}</span>
            <span class="amx-doc-desc">{{ desc }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="amx-footer">
      <div class="amx-wrap amx-footer-inner">
        <div class="amx-footer-brand">
          <span class="amx-disp amx-footer-name">AmphiX</span>
          <span class="amx-footer-tag">{{ t.footer.tagline }}</span>
        </div>
        <div class="amx-footer-cols">
          <div>
            <span class="amx-footer-h">{{ t.footer.eco }}</span>
            <a v-for="id in ORDER" :key="id" :href="`#${id}`">{{ NAMES[id] }}</a>
          </div>
          <div>
            <span class="amx-footer-h">{{ t.footer.docs }}</span>
            <a href="#quickstart">{{ t.footer.quick }}</a>
            <a href="#docs">{{ t.footer.devDocs }}</a>
            <a :href="page('how_to_write_readme')">{{ t.footer.contributing }}</a>
          </div>
          <div>
            <span class="amx-footer-h">{{ t.footer.community }}</span>
            <a :href="GITHUB" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://amprobo.github.io/" target="_blank" rel="noreferrer">{{ t.footer.website }}</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* ---------------------------------------------------------------------------
   Tokens. Surfaces follow VitePress's light / dark palette; the accent and the
   four project colors have a light and a dark shade so text keeps its contrast.
   ------------------------------------------------------------------------- */
.amx {
  --amx-accent: #b45309;
  --amx-accent-fill: #f59e0b;
  --amx-on-accent: #1b1b1f;
  --amx-robo: #b45309;
  --amx-sim: #0369a1;
  --amx-forge: #475569;
  --amx-embedded: #047857;
  --amx-surface: var(--vp-c-bg-soft);
  --amx-line: var(--vp-c-divider);
  --amx-display: 'Space Grotesk', var(--vp-font-family-base);

  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  line-height: 1.6;
}

:global(.dark) .amx {
  --amx-accent: #f59e0b;
  --amx-robo: #f5a524;
  --amx-sim: #38bdf8;
  --amx-forge: #cbd5e1;
  --amx-embedded: #34d399;
}

/* In dark mode, cards sit one step lighter than the band behind them */
:global(.dark) .amx-card,
:global(.dark) .amx-req { background: var(--vp-c-bg-soft); }

.c-robo { --c: var(--amx-robo); }
.c-sim { --c: var(--amx-sim); }
.c-forge { --c: var(--amx-forge); }
.c-embedded { --c: var(--amx-embedded); }
.c-all { --c: var(--vp-c-text-2); }

.amx-disp { font-family: var(--amx-display); }
.amx-mono { font-family: var(--vp-font-family-mono); }

.amx-wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
}

.amx-band { border-top: 1px solid var(--amx-line); }
.amx-band-alt { background: var(--vp-c-bg-alt); }
.amx-band > .amx-wrap { padding-top: 96px; padding-bottom: 96px; }

.amx-stack { display: flex; flex-direction: column; gap: 48px; }
.amx-head { display: flex; flex-direction: column; gap: 12px; max-width: 680px; }
.amx-head-wide { max-width: 960px; }

.amx-kicker { font-size: 13px; letter-spacing: 1.5px; color: var(--amx-accent); }
.amx-h1 { font-size: clamp(56px, 12vw, 96px); line-height: 0.95; font-weight: 700; letter-spacing: -3px; }
.amx-h2 { font-size: clamp(30px, 5vw, 44px); line-height: 1.15; font-weight: 700; text-wrap: balance; }
.amx-subtitle { font-size: clamp(24px, 4vw, 34px); line-height: 1.25; font-weight: 600; }
.amx-lead { max-width: 560px; font-size: 17px; color: var(--vp-c-text-2); }

a { transition: color 0.2s, border-color 0.2s, background-color 0.2s; }

/* ---------------------------------------------------------------- hero */
.amx-hero {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 56px;
  padding-top: 72px;
  padding-bottom: 96px;
}
.amx-hero-text {
  flex: 1 1 460px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.amx-hero-text .amx-kicker { text-transform: uppercase; }

.amx-actions { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px; }
.amx-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 48px;
  padding: 0 24px;
  border-radius: 10px;
  font-weight: 600;
}
.amx-btn-brand { background: var(--amx-accent-fill); color: var(--amx-on-accent); }
.amx-btn-brand:hover { background: #fbbf24; }
.amx-btn-alt { border: 1px solid var(--amx-line); background: var(--amx-surface); font-weight: 500; }
.amx-btn-alt:hover { border-color: var(--amx-accent); }
.amx-btn-ghost { padding: 0 16px; color: var(--vp-c-text-2); font-weight: 500; }
.amx-btn-ghost:hover { color: var(--vp-c-text-1); }

.amx-meta { display: flex; flex-wrap: wrap; gap: 8px 20px; padding-top: 8px; font-size: 13px; color: var(--vp-c-text-2); }

/* Ecosystem diagram: a hub with four project nodes in the corners */
.amx-diagram {
  position: relative;
  flex: 1 1 460px;
  min-width: 0;
  max-width: 560px;
  height: 470px;
  margin: 0 auto;
}
.amx-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
}
.amx-ring-outer { width: 400px; height: 400px; border: 1px solid var(--amx-line); opacity: 0.6; }
.amx-ring-inner { width: 260px; height: 260px; border: 1px dashed var(--amx-line); }
.amx-lines { position: absolute; inset: 0; width: 100%; height: 100%; }
.amx-lines path {
  fill: none;
  stroke: var(--c);
  stroke-opacity: 0.7;
  stroke-width: 1.5;
  stroke-dasharray: 5 6;
  vector-effect: non-scaling-stroke;
}
.amx-hub {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 156px;
  height: 156px;
  border-radius: 50%;
  border: 1.5px solid var(--amx-accent-fill);
  background: var(--amx-surface);
  color: var(--amx-accent-fill);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  text-align: center;
}
.amx-hub-name { font-size: 17px; font-weight: 700; color: var(--vp-c-text-1); }
.amx-hub-sub { font-size: 11px; color: var(--vp-c-text-2); }
.amx-edge {
  position: absolute;
  transform: translate(-50%, -50%);
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
  background: color-mix(in srgb, var(--c) 10%, var(--vp-c-bg));
  color: var(--c);
  font-size: 11px;
  white-space: nowrap;
}
.amx-node {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 204px;
  box-sizing: border-box;
  padding: 12px 10px;
  border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
  background: var(--amx-surface);
  display: flex;
  gap: 10px;
  align-items: center;
}
.amx-node:hover { border-color: var(--c); }
.amx-icon { display: flex; color: var(--c); }
.amx-node-text { display: flex; flex-direction: column; line-height: 1.3; }
.amx-node-name { font-weight: 700; white-space: nowrap; }
.amx-node-sub { font-size: 12px; color: var(--vp-c-text-2); }

/* -------------------------------------------------------- products */
.amx-products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
  gap: 20px;
}
.amx-card {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 28px;
  border-radius: 16px;
  border: 1px solid var(--amx-line);
  background: var(--vp-c-bg);
}
.amx-card-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.amx-badge-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--c) 30%, transparent);
}
.amx-status {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--amx-line);
  color: var(--vp-c-text-2);
}
.amx-card-name { font-size: 26px; font-weight: 700; line-height: 1.3; }
.amx-card-role { margin-top: 6px; font-size: 14px; font-weight: 500; color: var(--c); }
.amx-card-desc { font-size: 15px; color: var(--vp-c-text-2); }
.amx-points { display: flex; flex-direction: column; gap: 10px; font-size: 14px; }
.amx-points li { display: flex; gap: 10px; align-items: flex-start; }
.amx-dot { flex: none; width: 6px; height: 6px; margin-top: 9px; border-radius: 2px; background: var(--c); }
.amx-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.amx-tag {
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid var(--amx-line);
  background: var(--amx-surface);
  color: var(--vp-c-text-2);
}
.amx-card-foot {
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px solid var(--amx-line);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 4px 12px;
  font-size: 14px;
}
.amx-card-link { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; color: var(--c); }
.amx-card-link:hover { text-decoration: underline; }
.amx-repo { font-size: 13px; color: var(--vp-c-text-3); }
.amx-note { font-size: 13px; color: var(--vp-c-text-3); }

/* -------------------------------------------------------- workflow */
.amx-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  border: 1px solid var(--amx-line);
  border-radius: 16px;
  overflow: hidden;
  background: var(--amx-line);
  gap: 1px;
}
.amx-steps li { padding: 28px; display: flex; flex-direction: column; gap: 12px; background: var(--vp-c-bg-alt); }
.amx-step-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.amx-step-n { font-size: 28px; font-weight: 500; color: var(--vp-c-text-3); }
.amx-step-who {
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, var(--c) 40%, transparent);
  color: var(--c);
}
.amx-step-title { font-size: 21px; font-weight: 700; }
.amx-step-desc { font-size: 14px; color: var(--vp-c-text-2); }
.amx-loop { display: flex; align-items: center; gap: 12px; font-size: 14px; color: var(--vp-c-text-2); }
.amx-loop svg { flex: none; color: var(--amx-accent); }

/* ------------------------------------------------------ quick start */
.amx-quick {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  align-items: flex-start;
}
.amx-quick-text { flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 16px; }
.amx-req {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 18px;
  border-radius: 12px;
  border: 1px solid var(--amx-line);
  background: var(--vp-c-bg);
}
.amx-req-label { font-size: 12px; color: var(--vp-c-text-2); }
.amx-req-value { font-size: 14px; }
.amx-term {
  flex: 2 1 560px;
  min-width: 0;
  border-radius: 16px;
  border: 1px solid var(--amx-line);
  background: var(--vp-code-block-bg);
  overflow: hidden;
}
.amx-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 8px;
  border-bottom: 1px solid var(--amx-line);
}
.amx-tab {
  min-height: 44px;
  padding: 0 16px;
  border-radius: 8px;
  border: 1px solid transparent;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  cursor: pointer;
}
.amx-tab:hover { color: var(--vp-c-text-1); }
.amx-tab.active { color: var(--vp-c-text-1); border-color: var(--amx-accent-fill); background: var(--vp-c-bg-soft); }
.amx-code { padding: 24px; font-size: 14px; line-height: 2; overflow-x: auto; color: var(--vp-c-text-1); }
.amx-code-line { white-space: pre; }
.amx-prompt { color: var(--vp-c-text-3); user-select: none; }
.amx-comment { color: var(--vp-c-text-3); }

/* ------------------------------------------------------------- docs */
.amx-docs-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; }
.amx-accent-link { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; color: var(--amx-accent); }
.amx-accent-link:hover { text-decoration: underline; }
.amx-docs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: 16px;
}
.amx-doc {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 22px;
  border-radius: 14px;
  border: 1px solid var(--amx-line);
  background: var(--amx-surface);
}
.amx-doc:hover { border-color: var(--amx-accent); }
.amx-doc-title { font-size: 17px; font-weight: 700; }
.amx-doc-desc { font-size: 13px; line-height: 1.55; color: var(--vp-c-text-2); }

/* ----------------------------------------------------------- footer */
.amx-footer { border-top: 1px solid var(--amx-line); background: var(--vp-c-bg-alt); }
.amx-footer-inner {
  padding-top: 56px;
  padding-bottom: 56px;
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  justify-content: space-between;
}
.amx-footer-brand { display: flex; flex-direction: column; gap: 10px; max-width: 320px; }
.amx-footer-name { font-size: 20px; font-weight: 700; }
.amx-footer-tag { font-size: 14px; color: var(--vp-c-text-2); }
.amx-footer-cols { display: flex; flex-wrap: wrap; gap: 56px; font-size: 14px; }
.amx-footer-cols > div { display: flex; flex-direction: column; gap: 10px; }
.amx-footer-cols a:hover { color: var(--amx-accent); }
.amx-footer-h { font-size: 12px; color: var(--vp-c-text-2); }

/* ------------------------------------------------------- small screens */
@media (max-width: 640px) {
  .amx-wrap { padding: 0 20px; }
  .amx-band > .amx-wrap { padding-top: 64px; padding-bottom: 64px; }
  .amx-hero { padding-top: 40px; padding-bottom: 64px; gap: 40px; }

  /* The diagram becomes a hub over a 2 × 2 grid of nodes */
  .amx-diagram {
    height: auto;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .amx-ring,
  .amx-lines,
  .amx-edge { display: none; }
  .amx-hub,
  .amx-node { position: static; transform: none; }
  .amx-hub { grid-column: 1 / -1; justify-self: center; width: 132px; height: 132px; }
  .amx-node { width: auto; flex-direction: column; align-items: flex-start; left: auto !important; top: auto !important; }
}
</style>
