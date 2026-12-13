# 在 Ubuntu 上用 Docker 安装 RobotCAD

## 目录
1. [支持的环境](#支持的环境)
2. [准备工作](#准备工作)
3. [安装 Docker](#安装-docker)
4. [配置 Docker 用户权限](#配置-docker-用户权限)
5. [安装并检查 Docker Compose](#安装并检查-docker-compose)
6. [克隆 RobotCAD 源码](#克隆-robotcad-源码)
7. [用 Docker 运行 RobotCAD](#用-docker-运行-robotcad)
8. [可选：使用 FreeCAD AppImage](#可选-使用-freecad-appimage)
9. [常用维护命令](#常用维护命令)
10. [可选：Docker 镜像加速源](#可选-docker-镜像加速源)
11. [可选：NVIDIA / OpenGL 问题](#可选-nvidia-opengl-问题)
12. [验证安装](#验证安装)
13. [常用 Docker 命令](#常用-docker-命令)
14. [故障排查](#故障排查)
15. [参考链接](#参考链接)

---

## 支持的环境

本文介绍如何在 Ubuntu 上用 Docker 安装并运行 RobotCAD。RobotCAD 也叫 FreeCAD OVERCROSS，是一个面向机器人开发的 FreeCAD 工作台。

根据官方 README，Docker 方案已在以下环境中测试通过：

- Ubuntu 24.04
- Ubuntu 22.04
- Ubuntu 20.04
- Windows 10 + WSL2 Ubuntu 22.04

推荐环境：

- Ubuntu Desktop，最好是 Ubuntu 22.04 或 Ubuntu 24.04
- x86_64 电脑
- 具有 `sudo` 权限的用户账号
- 能访问 GitHub 和 Docker 镜像源的网络
- 如果要打开 FreeCAD / RobotCAD 图形界面，需要本地 Ubuntu 桌面会话，或者可用的 X11 显示环境

查看 Ubuntu 版本和 CPU 架构：

```bash
lsb_release -a
uname -m
```

如果使用的是 Jetson、Radxa 等 ARM64 设备，请先确认 RobotCAD 的 Docker 构建脚本和相关镜像支持 ARM64。

---

## 准备工作

更新系统并安装常用工具：

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl ca-certificates x11-xserver-utils
```

说明：

- `git`：用于克隆 RobotCAD 源码仓库。
- `curl`：用于安装 Docker。
- `ca-certificates`：用于 HTTPS 证书校验。
- `x11-xserver-utils`：提供 `xhost`，允许 Docker 容器通过 X11 显示图形窗口时需要用到。

---

## 安装 Docker

这一步沿用本仓库 [`nas_setup.md`](nas_setup.md) 中的 Docker 快速安装方法。

```bash
# 安装 Docker
curl -fsSL https://get.docker.com | sudo sh

# 检查版本
docker --version
```

如果 Docker 安装成功，会看到类似下面的输出：

```text
Docker version 28.x.x, build xxxxxxx
```

---

## 配置 Docker 用户权限

默认情况下，普通用户可能没有直接运行 Docker 命令的权限。把当前用户加入 `docker` 用户组：

```bash
sudo usermod -aG docker $USER
```

让新的用户组在当前终端中生效：

```bash
newgrp docker
```

Docker 官方的安装说明建议在把用户加入 `docker` 组后重启电脑。`newgrp docker` 可以让当前终端立即生效，但重启是最可靠的方法。

测试 Docker：

```bash
docker run hello-world
```

如果仍然看到 `permission denied while trying to connect to the Docker daemon socket`，请注销后重新登录，或重启电脑后再试。

---

## 安装并检查 Docker Compose

RobotCAD 的 Docker 目录可能会用到 Docker Compose / Buildx 插件。先检查 Docker Compose V2：

```bash
docker compose version
```

如果没有输出或提示找不到命令，安装 Compose 插件：

```bash
sudo apt install -y docker-compose-plugin
```

同时检查 Docker Buildx：

```bash
docker buildx version
```

如果缺少 Buildx，安装 Buildx 插件：

```bash
sudo apt install -y docker-buildx-plugin
```

再次检查：

```bash
docker compose version
docker buildx version
```

使用新版 Docker Compose V2 命令：

```bash
docker compose
```

除非你特意安装了旧版独立命令，否则不要使用：

```bash
docker-compose
```

---

## 克隆 RobotCAD 源码

克隆 RobotCAD 仓库：

```bash
cd ~/
git clone https://github.com/drfenixion/freecad.robotcad.git
```

进入 Docker 目录：

```bash
cd ~/freecad.robotcad/docker
```

---

## 用 Docker 运行 RobotCAD

在 RobotCAD 的 Docker 目录中运行：

```bash
bash run.bash -c
```

一行命令版本：

```bash
cd ~/ && git clone https://github.com/drfenixion/freecad.robotcad.git && cd freecad.robotcad/docker && bash run.bash -c
```

该脚本会构建或启动 RobotCAD / FreeCAD 的 Docker 环境，并在宿主机上打开 FreeCAD 图形窗口。

第一次运行可能耗时较长，因为 Docker 需要构建镜像并下载依赖。期间请保持网络稳定。

RobotCAD Docker 环境常用的宿主机挂载目录包括：

```text
docker/freecad/freecad_projects_save_place/   # FreeCAD 项目保存目录
docker/freecad/freecad_custom_appimage_dir           # 自定义 FreeCAD AppImage 存放目录
docker/ros2_ws/src                            # ROS 2 工作区的 src 目录
docker/ros2_ws/build_data                     # ROS 2 的 build / install / log 数据
~/.local/share/FreeCAD/Mod                    # 宿主机 FreeCAD Mod 目录
```

需要长期保存的项目文件请放在挂载目录中。不要把重要文件只存在容器里，因为没有从宿主机挂载的文件在容器删除后可能会丢失。

---

## 可选：使用 FreeCAD AppImage

官方 README 推荐使用 FreeCAD `1.1.*` 的 AppImage。FreeCAD `1.2.* dev` 也可能可用，但需要先更新 RobotCAD。

把 FreeCAD AppImage 放到这个目录：

```text
~/freecad.robotcad/docker/freecad/freecad_custom_appimage_dir
```

给 AppImage 添加可执行权限，例如：

```bash
chmod +x ~/freecad.robotcad/docker/freecad/freecad_custom_appimage_dir/*.AppImage
```

第一次使用自定义 AppImage 运行：

```bash
cd ~/freecad.robotcad/docker
bash run.bash -cif
```

首次运行之后，用下面的命令正常启动：

```bash
cd ~/freecad.robotcad/docker
bash run.bash -ci
```

---

## 常用维护命令

进入 RobotCAD 仓库：

```bash
cd ~/freecad.robotcad
```

更新 RobotCAD 并重新运行：

```bash
git pull
cd docker
bash run.bash -fc
```

强制新建容器并清理相关构建数据：

```bash
cd ~/freecad.robotcad/docker
bash run.bash -f
```

重新构建镜像并运行新容器：

```bash
cd ~/freecad.robotcad/docker
bash run.bash -b
```

清理旧的容器日志并启动 RobotCAD：

```bash
cd ~/freecad.robotcad/docker
bash run.bash -c
```

---

## 可选：Docker 镜像加速源

如果拉取 Docker 镜像或下载依赖很慢，可以配置 Docker 镜像加速源。

先检查是否已经存在 Docker 守护进程配置文件：

```bash
sudo ls /etc/docker/daemon.json
```

如果文件已经存在，不要直接覆盖，而是把 `registry-mirrors` 字段合并到现有配置中。

编辑配置文件：

```bash
sudo nano /etc/docker/daemon.json
```

配置示例：

```json
{
  "registry-mirrors": [
    "https://docker.m.daocloud.io",
    "https://docker.mirrors.ustc.edu.cn",
    "https://docker.nju.edu.cn"
  ]
}
```

重启 Docker：

```bash
sudo systemctl daemon-reload
sudo systemctl restart docker
```

检查 Docker 配置：

```bash
docker info
```

不要盲目照抄旧脚本里的 Docker apt 源设置。除非已经安装并确实需要 NVIDIA Container Toolkit，否则也不要添加 `nvidia-container-runtime`。

---

## 可选：NVIDIA / OpenGL 问题

RobotCAD / FreeCAD 是图形界面程序，部分电脑可能会遇到 OpenGL 或 GPU 相关的问题。

先检查宿主机的 NVIDIA 驱动是否正常：

```bash
nvidia-smi
```

如果宿主机的显卡驱动不正常，请先修好宿主机驱动，再排查 Docker 内的图形问题。

如果启动时出现类似 `failed to create drawable` 的错误，RobotCAD README 建议强制启用 NVIDIA 容器选项：

```bash
cd ~/freecad.robotcad/docker
bash run.bash -fcn
```

如果你的电脑没有 NVIDIA 显卡，或者只使用 CPU / 集成显卡，则不需要运行本节的命令。

---

## 验证安装

### 1. 验证 Docker

```bash
docker --version
docker compose version
docker buildx version
docker run hello-world
```

### 2. 验证 RobotCAD 容器

进入 RobotCAD 的 Docker 目录：

```bash
cd ~/freecad.robotcad/docker
```

启动 RobotCAD：

```bash
bash run.bash -c
```

如果 FreeCAD / RobotCAD 图形窗口成功打开，说明基础环境已经可用。

### 3. 验证项目保存目录

在 FreeCAD / RobotCAD 中把一个测试项目保存到挂载的项目目录，例如：

```text
~/freecad.robotcad/docker/freecad/freecad_projects_save_place/
```

然后回到 Ubuntu 终端，确认文件存在：

```bash
ls ~/freecad.robotcad/docker/freecad/freecad_projects_save_place/
```

---

## 常用 Docker 命令

列出正在运行的容器：

```bash
docker ps
```

列出所有容器：

```bash
docker ps -a
```

列出镜像：

```bash
docker images
```

查看容器日志：

```bash
docker logs <container-name-or-id>
```

进入正在运行的容器：

```bash
docker exec -it <container-name-or-id> bash
```

停止容器：

```bash
docker stop <container-name-or-id>
```

删除容器：

```bash
docker rm <container-name-or-id>
```

---

## 故障排查

### 1. 连接 Docker 守护进程时权限被拒绝

现象：

```text
permission denied while trying to connect to the Docker daemon socket
```

解决方法：

```bash
sudo usermod -aG docker $USER
newgrp docker
```

如果仍然失败，请注销后重新登录，或重启电脑。

### 2. 找不到 `docker compose` 命令

安装 Docker Compose 插件：

```bash
sudo apt update
sudo apt install -y docker-compose-plugin
```

验证：

```bash
docker compose version
```

### 3. `xhost: command not found`

安装提供 `xhost` 的软件包：

```bash
sudo apt install -y x11-xserver-utils
```

### 4. 图形窗口没有出现

先检查 `DISPLAY`：

```bash
echo $DISPLAY
```

允许本地 Docker 容器访问 X 服务器：

```bash
xhost +local:docker
```

Ubuntu 24.04 默认可能使用 Wayland。如果图形界面仍然不出现，请注销，在登录界面的齿轮菜单中选择 **Ubuntu on Xorg**，重新登录后再试。

使用完毕后，可以撤销 X 服务器的访问权限：

```bash
xhost -local:docker
```

### 5. Docker 拉取或构建很慢

可以尝试：

- 检查网络连接。
- 配置 Docker 镜像加速源。
- 如果团队提供了内部镜像源，使用内部镜像源。
- 重新运行 `bash run.bash -c`。

### 6. `failed to create drawable`

如果使用 NVIDIA 显卡，尝试：

```bash
cd ~/freecad.robotcad/docker
bash run.bash -fcn
```

如果没有 NVIDIA 显卡，不建议使用这个选项。

### 7. Docker 构建时的 UID 或用户名问题

如果构建脚本无法识别当前用户名，先查看用户名：

```bash
echo $USER
```

然后显式指定用户名运行脚本：

```bash
cd ~/freecad.robotcad/docker
USER=replace_with_your_user_name bash run.bash
```

把 `replace_with_your_user_name` 替换为 `echo $USER` 的输出。

### 8. RobotCAD 与 FreeCAD CROSS 工作台冲突

RobotCAD 和 FreeCAD CROSS 工作台使用相同的命名空间，可能会产生冲突。如果之前安装过 CROSS 工作台，请先删除 CROSS，再安装或运行 RobotCAD。

### 9. FreeCAD 段错误

如果 FreeCAD 启动时出现以下错误：

```text
Program received signal SIGSEGV, Segmentation fault.
```

常见原因是 FreeCAD 相关目录的权限不正确。常见的目录是：

```text
~/.local/share/FreeCAD
```

把所有者改回当前用户：

```bash
sudo chown -R $USER:$USER ~/.local/share/FreeCAD
```

如果是从 v7 之前的版本迁移到 v7 及以上版本，尝试：

```bash
cd ~/freecad.robotcad
git pull
cd docker
bash run.bash -bco
```

如果已经在使用 v7 之后的版本，尝试：

```bash
cd ~/freecad.robotcad
git pull
cd docker
bash run.bash -fco
```

---

## 参考链接

- [RobotCAD / FreeCAD OVERCROSS GitHub 仓库](https://github.com/drfenixion/freecad.robotcad)
- [RobotCAD Docker README](https://github.com/drfenixion/freecad.robotcad/blob/main/docker/README.md)
- [FreeCAD 官网](https://www.freecad.org/)
- [ROS 官网](https://www.ros.org/)
- [在 Ubuntu 上安装 Docker Engine](https://docs.docker.com/engine/install/ubuntu/)
- [本仓库的 Ubuntu 24.04 环境搭建](../ubuntu_setup/ubuntu_setup.md)
- [本仓库的 NAS Docker 搭建](nas_setup.md)
