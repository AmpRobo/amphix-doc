# Beginner Developer Tutorial

Step-by-step guides for development setup on Ubuntu, embedded targets, and common tooling.

📖 **在线阅读：** https://amp-robo.github.io/beginner_developer_tutorial/

---

## 关于本仓库

教程内容位于 [`docs/`](docs/) 目录，由 [VitePress](https://vitepress.dev/) 搭建静态网站，并通过 GitHub Actions 自动部署到 GitHub Pages。

```sh
# 本地预览（默认 http://localhost:5173）
npm install
npm run dev

# 构建静态文件到 .vitepress/dist
npm run build

# 预览构建产物
npm run preview
```

本地改完文档后，推送到 `main` 分支即可触发 CI 自动发布。

---

## 内容索引

教程分为四个分类：

| 分类 | 说明 |
|------|------|
| [`docs/ubuntu_setup/`](docs/ubuntu_setup/) | Ubuntu 24.04 系统安装与开发环境搭建 |
| [`docs/embedded_hardware/`](docs/embedded_hardware/) | RTOS、单板计算机与机器人学库（NuttX、Jetson、Radxa、ROS 2、RealSense、Pinocchio） |
| [`docs/server_and_container/`](docs/server_and_container/) | NAS 服务器与容器化应用 |
| [`docs/dev_tools/`](docs/dev_tools/) | 日常开发工具（Git、VS Code、clang-format、远程桌面、网站开发） |

### 1. `ubuntu_setup/` — Ubuntu 系统与环境

| 文件 | 内容 |
|------|------|
| [`ubuntu_setup.md`](docs/ubuntu_setup/ubuntu_setup.md) | **Ubuntu 24.04 上手：** 系统安装与初始配置、基础 Shell 命令、Git/GitHub、小 RP2350 与 **Zephyr**（SDK 布局、编译、UF2 烧录）、**STM32** 工具链与 CubeIDE、**Anaconda**、**PyTorch**（CUDA vs CPU）、**YOLO**、浏览器与 VPN，以及编辑器（**VS Code**、**Octave**）。可参考 [`setup-dev-env.sh`](docs/ubuntu_setup/setup-dev-env.sh) 自动化配置。 |
| [`ubuntu_environment_setup.md`](docs/ubuntu_setup/ubuntu_environment_setup.md) | **GitHub** SSH 公钥与 **submodule**；**OpenSSH** 服务端与防火墙；`~/.bashrc` 终端配色；**Fcitx5** 中日文输入法；**TeXstudio** + **texlive-full** 及暗色主题技巧；**OpenGL/Mesa** 开发包；**eGPU**（雷雳、NVIDIA/AMD、`boltctl` 排错）。 |
| [`yolo_environment.md`](docs/ubuntu_setup/yolo_environment.md) | **YOLO** 环境：conda 创建 Python 3.8.20 环境、PyTorch 搭配 CUDA 12.4、Ultralytics 安装。 |
| [`setup-dev-env.sh`](docs/ubuntu_setup/setup-dev-env.sh) | `ubuntu_setup.md` 引用的自动化基础环境配置脚本。 |
| [`new_ubuntu_enviroment_setup/`](docs/ubuntu_setup/new_ubuntu_enviroment_setup/) | 全新机器初始化：`new_ubuntu_enviroment_setup.sh`（主脚本）、`nvidia_cuda11.8_install.sh`、`nvidia_cuda12.2_install.sh`，以及 apt 换源列表 `source22.04.list` / `source24.04.list`。 |

### 2. `embedded_hardware/` — 嵌入式 / RTOS / 机器人

| 文件 | 内容 |
|------|------|
| [`nuttx_driver_porting_guide.md`](docs/embedded_hardware/nuttx_driver_porting_guide.md) | 篇幅最长的 **NuttX 驱动移植**指南，以 **ICM42688** 在 **树莓派 Pico W** 上实战为例：RTOS 与 Linux 对比、Kconfig/Make 编译流程、**I2C** 驱动骨架、板级 bringup、**defconfig**、测试程序、烧录与串口验证、故障排查，并附参考链接与示例工程网盘链接。 |
| [`nuttx.md`](docs/embedded_hardware/nuttx.md) | **NuttX** 短笔记：通过 **`CONFIG_APPS_DIR`** 替换或迁移 **`apps/`** 目录（源码树之外的应用开发）。 |
| [`nvidia_jetson.md`](docs/embedded_hardware/nvidia_jetson.md) | **Jetson Orin NX** 硬件链接、通过 SDK Manager 安装 **JetPack** 的参考，以及在 **`/etc/systemd/sleep.conf`** 中设置 **`SuspendMode=freeze`** 禁用深度休眠。 |
| [`radxa.md`](docs/embedded_hardware/radxa.md) | **Radxa** 单板：用 **`u-boot-install`** 与 **`ubuntu-rockchip-install`** 写入 eMMC/SD、Zero **3W/3E** 上的 **Ubuntu 24.04**、**ROS2** Rolling/Jazzy 说明，以及 **netplan**、**ubuntu-rockchip** wiki 与 Radxa 设备树文档链接。 |
| [`ros2.md`](docs/embedded_hardware/ros2.md) | **ROS 2 Jazzy** 安装与使用：**`ros2 run demo_nodes_cpp talker`**、**`colcon build`**（工作区、软链接安装、选择包构建）与基础验证。 |
| [`realsense.md`](docs/embedded_hardware/realsense.md) | 从源码编译 **Intel RealSense librealsense**（依赖、克隆、**udev** 规则、cmake 安装、可选内核补丁脚本）、**`lsusb`** 检查与 **`realsense-viewer`**。 |
| [`pinocchio.md`](docs/embedded_hardware/pinocchio.md) | **Pinocchio** 机器人学库：**Pixi**、**eigenpy** 与 **example-robot-data** 源码构建，以及从上游编译 Pinocchio。 |

### 3. `server_and_container/` — 服务器与容器

| 文件 | 内容 |
|------|------|
| [`nas_setup.md`](docs/server_and_container/nas_setup.md) | Ubuntu Server 24.04 上的 **NAS** 搭建：通用工具、**Docker** 与 Compose、**Zerotier** 组网、磁盘与存储配置。 |
| [`robotcad_ubuntu_docker_setup.md`](docs/server_and_container/robotcad_ubuntu_docker_setup.md) | 用 Docker 安装 **RobotCAD**：支持的环境、Docker 权限、克隆源码、运行容器、可选 FreeCAD AppImage、镜像加速源、NVIDIA/OpenGL 注意事项与日常维护命令。 |

### 4. `dev_tools/` — 开发日常工具

| 文件 | 内容 |
|------|------|
| [`git.md`](docs/dev_tools/git.md) | 安装 **git**、配置全局用户名与邮箱、**GitHub SSH**（ed25519）、**约定式提交前缀**（`feat:`、`fix:` 等）、分支与 PR 流程（SSH 克隆、特性分支、推送、合并请求）及常用命令。 |
| [`clang_format_usage.md`](docs/dev_tools/clang_format_usage.md) | 安装 **clang-format**、原地格式化、内置风格（LLVM、Google 等）、生成 **`.clang-format`**，以及用 **find** + **xargs** 批量格式化。 |
| [`vscode.md`](docs/dev_tools/vscode.md) | VS Code 插件：**LaTeX Workshop**、**Markdown All in One**（目录命令）、**Draw.io Integration**、**Markdown Table Prettifier**。 |
| [`ubuntu_program_tools.md`](docs/dev_tools/ubuntu_program_tools.md) | **Remmina** 远程桌面、**Byobu**、**SerialPortAssistant** 与串口权限、Linux 翻墙方法链接、通过 sysfs 查看 **CPU 温度**。 |
| [`remote_desktop.md`](docs/dev_tools/remote_desktop.md) | Ubuntu 上配置 **xrdp**（安装、服务、**ufw** 放行 3389），并用 Windows/macOS/Linux 的 RDP 客户端连接，会话类型选 **Xorg**。 |
| [`windows_program_tools.md`](docs/dev_tools/windows_program_tools.md) | **PuTTY**：用 `putty.exe -cleanup` 清理已保存的会话。 |
| [`website_development.md`](docs/dev_tools/website_development.md) | Ubuntu 上的 **Node.js/npm**、**React** 落地页模板链接、**`npm install`**、**`npm run build`**、用 **`serve`** 托管静态产物，以及 **`npm start`**。 |

### 5. 贡献与写作规范

| 文件 | 内容 |
|------|------|
| [`how_to_write_readme.md`](docs/how_to_write_readme.md) | 仓库教程文档的书写约定：标题与目录锚点、表格、代码块、链接、排版风格，以及提交前自查清单。 |
| [`how_to_build_website.md`](docs/how_to_build_website.md) | **如何从零制作并上线本教程网站：** 环境准备、VitePress 项目骨架、站点配置、主题与首页、GitHub Actions 自动部署、GitHub Pages 开启，以及上线后的日常修改流程与常见问题排查。 |

---

## 贡献

欢迎补充和修正教程。请遵循 [`docs/how_to_write_readme.md`](docs/how_to_write_readme.md) 的文档规范，并遵循 [`docs/dev_tools/git.md`](docs/dev_tools/git.md) 中的提交约定（`feat:` / `fix:` / `chore:` / `update:`）。

想自己改这个网站？见 [`docs/how_to_build_website.md`](docs/how_to_build_website.md) —— 里面有从零搭建、部署上线到日常修改的完整步骤。

由于 `main` 为受保护分支，请从特性分支发起 Pull Request：

```sh
git checkout -b feat/xxxxxxx
git add .
git commit -m "feat: xxxxxx"
git push origin feat/xxxxxxx
```

---

## License

[Apache License 2.0](LICENSE)
