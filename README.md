# Beginner Developer Tutorial

Step-by-step guides for development setup on Ubuntu, embedded targets, and common tooling.

The tutorials are organized into four categories:

| Category | Description |
|----------|-------------|
| [`ubuntu_setup/`](ubuntu_setup/) | Ubuntu 24.04 onboarding and general environment setup |
| [`embedded_hardware/`](embedded_hardware/) | RTOS, SBC and robotics libraries (NuttX, Jetson, Radxa, ROS 2, RealSense, Pinocchio) |
| [`server_and_container/`](server_and_container/) | NAS server and Dockerized applications |
| [`dev_tools/`](dev_tools/) | Everyday development tools (Git, VS Code, clang-format, remote desktop, web) |

---

## 1. `ubuntu_setup/` — Ubuntu system & environment

| File | What it covers |
|------|----------------|
| [`ubuntu_setup.md`](ubuntu_setup/ubuntu_setup.md) | **Ubuntu 24.04 onboarding:** install and first steps, basic shell commands, Git/GitHub basics, Xiao RP2350 and **Zephyr** (SDK layout, build, UF2 flash), **STM32** toolchain and CubeIDE, **Anaconda**, **PyTorch** (CUDA vs CPU), **YOLO**, browsers and VPN pointers, and editors (**VS Code**, **Octave**). References [`setup-dev-env.sh`](ubuntu_setup/setup-dev-env.sh) for automated setup. |
| [`ubuntu_environment_setup.md`](ubuntu_setup/ubuntu_environment_setup.md) | **GitHub** SSH keys and **submodules**; **OpenSSH** server and firewall; terminal colors in `~/.bashrc`; **Fcitx5** for Chinese/Japanese input; **TeXstudio** + **texlive-full** and dark-theme tips; **OpenGL/Mesa** dev packages; **eGPU** (Thunderbolt, NVIDIA/AMD, `boltctl`, troubleshooting). |
| [`yolo_environment.md`](ubuntu_setup/yolo_environment.md) | **YOLO** environment: conda env with Python 3.8.20, PyTorch with CUDA 12.4, and Ultralytics installation. |
| [`setup-dev-env.sh`](ubuntu_setup/setup-dev-env.sh) | Script referenced by `ubuntu_setup.md` for automated base environment setup. |
| [`new_ubuntu_enviroment_setup/`](ubuntu_setup/new_ubuntu_enviroment_setup/) | Fresh-machine bootstrap: `new_ubuntu_enviroment_setup.sh` (main script), `nvidia_cuda11.8_install.sh`, `nvidia_cuda12.2_install.sh`, and the apt mirror lists `source22.04.list` / `source24.04.list`. |

## 2. `embedded_hardware/` — RTOS, SBC & robotics

| File | What it covers |
|------|----------------|
| [`nuttx_driver_porting_guide.md`](embedded_hardware/nuttx_driver_porting_guide.md) | Long **NuttX driver porting** guide using **ICM42688** on **Raspberry Pi Pico W**: RTOS vs Linux, Kconfig/Make flow, **I2C** driver skeleton, board bringup, **defconfig**, test app, flash/serial test, troubleshooting, and links to reference material (includes Baidu disk link for example project). |
| [`nuttx.md`](embedded_hardware/nuttx.md) | Short **NuttX** note: replacing or relocating **`apps/`** via **`CONFIG_APPS_DIR`** (out-of-tree apps, per Apache NuttX docs). |
| [`nvidia_jetson.md`](embedded_hardware/nvidia_jetson.md) | **Jetson Orin NX** hardware links, **JetPack** via SDK Manager reference, and disabling deep sleep by setting **`SuspendMode=freeze`** in **`/etc/systemd/sleep.conf`**. |
| [`radxa.md`](embedded_hardware/radxa.md) | **Radxa** boards: **`u-boot-install`** and **`ubuntu-rockchip-install`** to eMMC/SD, **Ubuntu 24.04** on Zero **3W/3E**, **ROS2** Rolling/Jazzy mention, and pointers to **netplan**, **ubuntu-rockchip** wiki, and Radxa device-tree docs. |
| [`ros2.md`](embedded_hardware/ros2.md) | **ROS 2 Jazzy** on Ubuntu: **`ros2 run demo_nodes_cpp talker`**, **`colcon build`** (workspace, symlink install, package select), and basic verification. ROS2 tutorial: https://husarion.com/tutorials/ros2-tutorials/ros2/ |
| [`realsense.md`](embedded_hardware/realsense.md) | Build **Intel RealSense librealsense** from source (deps, clone, **udev** rules, cmake install, optional kernel patch script), **`lsusb`** check, and **`realsense-viewer`**. |
| [`pinocchio.md`](embedded_hardware/pinocchio.md) | **Pinocchio** robotics library: **Pixi**, **eigenpy** and **example-robot-data** from source, then build Pinocchio from upstream with links. |

## 3. `server_and_container/` — NAS & Docker

| File | What it covers |
|------|----------------|
| [`nas_setup.md`](server_and_container/nas_setup.md) | **NAS** setup on Ubuntu Server 24.04: general tools, **Docker** + Compose, **Zerotier** networking, and disk/storage configuration. |
| [`robotcad_ubuntu_docker_setup.md`](server_and_container/robotcad_ubuntu_docker_setup.md) | Install **RobotCAD** on Ubuntu with Docker: supported environment, Docker permissions, cloning the source, running the container, optional FreeCAD AppImage, registry mirrors, NVIDIA/OpenGL notes, and maintenance commands. |

## 4. `dev_tools/` — Everyday development tools

| File | What it covers |
|------|----------------|
| [`git.md`](dev_tools/git.md) | Install **git**, global user/email, **GitHub SSH** (ed25519), **conventional-style commit prefixes** (`feat:`, `fix:`, etc.), branch/PR workflow (clone via SSH, feature branch, push, merge request), and everyday **git** commands. |
| [`clang_format_usage.md`](dev_tools/clang_format_usage.md) | Install **clang-format**, in-place formatting, built-in styles (LLVM, Google, …), generating **`.clang-format`**, and formatting many files with **find** + **xargs**. |
| [`vscode.md`](dev_tools/vscode.md) | Install VS Code from App Center. **VS Code** plugins: **LaTeX Workshop**, **Markdown All in One** (TOC commands), **Draw.io Integration** and **Markdown Table Prettifier**. |
| [`ubuntu_program_tools.md`](dev_tools/ubuntu_program_tools.md) | Links for **Remmina** / remote desktop; **Byobu**; **SerialPortAssistant** and serial permissions; a Linux proxy-bypass wiki link; checking **CPU temperature** from sysfs. |
| [`remote_desktop.md`](dev_tools/remote_desktop.md) | **xrdp** on Ubuntu (install, service, **ufw** port 3389) and connecting from Windows/macOS/Linux RDP clients; session type **Xorg**. |
| [`windows_program_tools.md`](dev_tools/windows_program_tools.md) | **PuTTY:** clearing saved sessions with `putty.exe -cleanup`. |
| [`website_development.md`](dev_tools/website_development.md) | **Node.js/npm** on Ubuntu, a **React landing page** template link, **`npm install`**, **`npm run build`**, serving with **`serve`**, and **`npm start`**. |

---

For full commands and details, open the linked file; the tables above are only an index.
