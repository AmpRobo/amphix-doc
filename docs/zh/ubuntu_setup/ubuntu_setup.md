# Ubuntu 24.04 开发环境搭建
## 目录
1. [安装 Ubuntu 24.04](#安装-ubuntu-24-04)
2. [Ubuntu 24.04 基础更新](#ubuntu-24-04-基础更新)
3. [GitHub 使用](#github-使用)
4. [Pico 开发环境](#pico-开发环境)
5. [STM32 开发环境](#stm32-开发环境)
6. [Anaconda 环境](#anaconda-环境)
7. [PyTorch 环境](#pytorch-环境)
8. [Darknet 环境](#darknet-环境)
9. [浏览器与 VPN](#浏览器与-vpn)
10. [常用开发软件](#常用开发软件)

---

## 安装 Ubuntu 24.04
### 目的
安装最新的 Ubuntu，作为开发环境的基础系统。

### 准备工作
1. 从 [Ubuntu 官网](https://ubuntu.com/download/desktop) 下载 Ubuntu 24.04 LTS ISO 镜像。
2. 制作 USB 启动盘（推荐使用 [Balena Etcher](https://www.balena.io/etcher/)）。

### 安装步骤
1. 插入 U 盘（>=16GB），重启电脑，并在 BIOS/UEFI 中把 U 盘设为第一启动项。
2. 选择 **Install Ubuntu**。
3. 分区：建议至少 500 GB。
4. 设置用户名、密码和计算机名。
5. 安装完成后重启。

### 首次启动检查
```bash
# 查看系统信息
lsb_release -a
# 查看磁盘空间
df -h
```

### 基础终端命令
```bash
# 显示当前目录
pwd
# 列出目录内容
ls
ls -l         # 详细列表
ls -a         # 包含隐藏文件

# 切换目录
cd /path/to/directory
cd ..         # 上级目录
cd ~          # 主目录

# 创建目录和文件
mkdir new_folder
touch file.txt
# 复制、移动、删除
cp source.txt dest.txt     # 复制文件
mv old.txt new.txt         # 移动或重命名
rm file.txt                # 删除文件
rm -r folder_name          # 删除目录及其内容

# 查看和编辑文件
cat file.txt
less file.txt
head file.txt     # 前 10 行
tail file.txt     # 后 10 行
nano file.txt     # 简单的终端编辑器
vim file.txt      # 高级编辑器

# 系统信息与管理
whoami                    # 当前用户
uname -a                  # 系统信息
lsb_release -a
df -h                     # 磁盘空间
free -h                   # 内存使用情况
sudo apt update           # 刷新软件包列表
sudo apt upgrade -y       # 升级已安装的软件包
sudo apt install package  # 安装软件包
sudo apt remove package   # 卸载软件包

# 权限
ls -l                               # 查看文件权限
chmod 755 file.txt                  # 修改权限
sudo chown user:group file.txt      # 修改所有者
```

## Ubuntu 24.04 基础更新
### 常用步骤
```bash
# 更新系统
sudo apt update && sudo apt upgrade -y
```

### Ubuntu 环境配置
基础配置和软件安装可以直接运行脚本：
[`setup-dev-env.sh`](https://github.com/AmpRobo/amphix-doc/blob/main/docs/ubuntu_setup/setup-dev-env.sh)。

---

## GitHub 使用
### 说明
Git 是最常用的版本控制系统，用于管理代码和协作开发。开始之前请先注册一个 GitHub 账号。

### 安装
1. 安装 Git：
```sh
sudo apt update
sudo apt install git -y
git --version
```

2. 初始配置
第一次使用 Git 时，设置用户名和邮箱，以便提交记录正确归属：
```sh
# 全局用户名
git config --global user.name "Your username"
# 全局邮箱
git config --global user.email "your.email@example.com"
# 查看配置
git config --list
```

3. 常用命令
```sh
# 克隆仓库
git clone https://github.com/username/repo.git
# 暂存修改
git add filename       # 单个文件
git add .              # 当前目录下的所有修改
# 提交
git commit -m "Commit message"
# 推送到 GitHub
git push origin branch-name
# 拉取更新
git pull origin branch-name
# 分支
git branch             # 列出本地分支
git branch new-branch  # 创建分支
git checkout branch-name  # 切换分支
git merge branch-name  # 合并分支
git branch -d branch-name  # 删除本地分支
git push origin --delete branch-name  # 删除远程分支
```

---

## Pico 开发环境
### 说明
可以使用树莓派官方的 Raspberry Pi Pico SDK 进行开发。

### 安装
1. 安装构建工具：
```sh
sudo apt-get install cmake gcc-arm-none-eabi libnewlib-arm-none-eabi build-essential
sudo apt-get install pkg-config libusb-1.0-0-dev
```

2. 按如下结构组织源码目录：
```sh
screw_drive_unit_pico/
  |->pico-sdk/
  |->pico-examples/
  |->screw_drive_unit_pico/
```

3. 初始化子模块：
```sh
git submodule update --init
cd pico-sdk
git submodule update --init
```

4. 在 shell 中设置 `PICO_SDK_PATH`（把路径替换成仓库的实际位置）：
```sh
cd ~
echo "export PICO_SDK_PATH=$HOME/(to your directory path)/screw_drive_unit_pico/pico-sdk" >> ~/.bashrc
. ~/.bashrc
```

### 使用
1. 编译：
```sh
cd ~/screw_drive_unit_pico/screw_drive_unit_pico
mkdir build
cd build
cmake .. -DPICO_BOARD=pico_w -DCMAKE_BUILD_TYPE=Release
make
```

2. 烧录固件
按住 Pico 上的 **BOOTSEL** 按键，同时用 Micro USB 线连接电脑，Pico 会显示为一个 USB 存储设备。把 `build` 文件夹中的 `main.uf2` 复制到这个盘里即可。

---

## STM32 开发环境
### 说明
安装 STM32 单片机开发所需的工具链和 IDE。

### 安装
```bash
# ARM 工具链
sudo apt install gcc-arm-none-eabi gdb-multiarch -y

# 从 ST 官网下载 STM32CubeIDE
wget https://www.st.com/en/development-tools/stm32cubeide.html
# 按照 ST 的安装说明进行安装
```

### 常用工具
- `st-flash`（烧录）
```bash
sudo apt install stlink-tools -y
```

---

## Anaconda 环境
### 说明
Anaconda 提供用于科学计算和机器学习的 Python 发行版，可以为每个项目创建独立的环境。

### 安装
1. 在 Anaconda 官网选择 **Linux** → **64-bit (x86_64)**，复制安装包链接。
2. 在终端中执行：
```bash
wget https://repo.anaconda.com/archive/Anaconda3-2024.02-Linux-x86_64.sh
bash Anaconda3-2024.02-Linux-x86_64.sh
```

### 初始化
```bash
source ~/.bashrc
conda create -n dev python=3.10 -y
conda activate dev
```

---

## PyTorch 环境
### 说明
安装用于深度学习的 PyTorch。

### 安装
1. 激活你的 Conda 环境。
2. 如果要安装 GPU 版本，先安装 NVIDIA 驱动和 CUDA。
3. 在 [PyTorch 官网](https://pytorch.org) 选择类似下面的选项：
   **PyTorch Build:** Stable（例如 2.3.1）
   **Your OS:** Linux
   **Package:** Conda
   **Language:** Python
   **Compute Platform:** CUDA x.x（需要 NVIDIA 驱动和 CUDA 工具包）

```bash
# GPU（CUDA）版或纯 CPU 版示例
conda install pytorch torchvision torchaudio pytorch-cuda=12.1 -c pytorch -c nvidia
conda install pytorch torchvision torchaudio cpuonly -c pytorch
```

**验证：**
```bash
python -c "import torch; print(torch.cuda.is_available())"
```

---

## Darknet 环境
### 目的
Darknet 是一个用 C/C++ 编写的卷积神经网络框架，可以运行 YOLO 模型做目标检测。

### 安装
1. 克隆并编译：
```bash
git clone https://github.com/pjreddie/darknet.git
cd darknet
make
```

2. 参考官方说明进行配置：https://pjreddie.com/darknet/

3. 测试 Darknet：
```bash
# 下载 YOLOv3 权重
wget https://pjreddie.com/media/files/yolov3.weights
# 对示例图片运行检测
./darknet detect cfg/yolov3.cfg yolov3.weights data/dog.jpg
```

---

## 浏览器与 VPN
### 目的
安装浏览器，以及在需要时用于访问外网的工具。

### 浏览器
1. 系统默认安装了 **Firefox**（可以通过 **Add-ons** 添加扩展）。
2. **Google Chrome**（可选）：
```bash
cd ~/Downloads
wget https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
sudo dpkg -i google-chrome-stable_current_amd64.deb
# 如果出现依赖错误：
sudo apt -f install -y
```

### VPN 选择
- Clash Verge
- v2ray / xray-core

---

## 常用开发软件
### 概览
推荐的日常开发编辑器和工具。

### VS Code（推荐）
1. **安装 VS Code**
   - 图形界面：打开 **Ubuntu Software**，搜索 **Visual Studio Code**，点击 **Install**。
   - 命令行：
```bash
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg
sudo install -D -o root -g root -m 644 packages.microsoft.gpg /etc/apt/trusted.gpg.d/
sudo sh -c 'echo "deb [arch=amd64,arm64,armhf signed-by=/etc/apt/trusted.gpg.d/packages.microsoft.gpg] https://packages.microsoft.com/repos/code stable main" > /etc/apt/sources.list.d/vscode.list'
rm -f packages.microsoft.gpg
sudo apt update
sudo apt install -y code
```

2. **适合新手的常用插件**
   打开 VS Code → **Extensions**，安装例如：
   - **C/C++** —— 智能提示与调试
   - **Python** —— 语法支持与调试
   - **Git Graph** —— 可视化提交历史
   - **Chinese (Simplified)** —— 中文界面（安装后：Ctrl+Shift+P → **Configure Display Language**）
   - **Code Runner** —— 快速运行代码片段

3. **基本操作**
   - **打开文件夹：** **File** → **Open Folder**
   - **运行：** 安装 Code Runner 后，点击编辑器中的 ▶ 按钮
   - **调试：** 按 F5 并选择环境（例如 Python、C++）

### Sublime Text（轻量编辑器）
```bash
# 添加 Sublime 的 apt 软件源
wget -qO - https://download.sublimetext.com/sublimehq-pub.gpg | gpg --dearmor | sudo tee /etc/apt/trusted.gpg.d/sublimehq-archive.gpg > /dev/null
echo "deb https://download.sublimetext.com/ apt/stable/" | sudo tee /etc/apt/sources.list.d/sublime-text.list
# 安装
sudo apt update
sudo apt install -y sublime-text
```

### Octave（类似 MATLAB 的数值计算软件）
1. 安装：
```bash
sudo apt update
sudo apt install octave -y
# 启动
octave --gui
octave
```

2. **基础用法**
   - 算术运算：`2 + 3`、`5 - 2`、`4 * 3`、`8 / 2`、`2^3`
   - 变量与矩阵：
```text
a = 5;
b = [1, 2, 3];
c = [1; 2; 3];
A = [1 2; 3 4];
```
   - 矩阵运算：`B = A'`、`C = A * A`、`D = A .* A`
   - 常用函数：`sum`、`mean`、`max`、`min`、`size`、`eye`、`zeros`、`ones`
   - 绘图示例：
```text
x = 0:0.1:2*pi;
y = sin(x);
plot(x, y)
title('Sine wave')
xlabel('x')
ylabel('sin(x)')
grid on
```
   - 函数与脚本：保存为 `example.m`，在 Octave 中运行 `example`。
   - 小技巧：`help functionname`、`clc`、`clear`、`close all`。大多数兼容 MATLAB 的 `.m` 文件都可以在 Octave 中运行。

### LaTeX + VS Code（论文与排版）
1. 在 Ubuntu 24.04 上安装 TeX Live：
```bash
sudo apt update
sudo apt install texlive-full -y
```

2. 打开 VS Code，安装 **LaTeX Workshop** 插件。

3. 在 `settings.json` 中配置 LaTeX Workshop（Ctrl+, → 搜索 **settings.json** → **Edit in settings.json**）。

4. 示例文档 `example.tex`（英文；如果需要中文，加上 `ctex`）：
```latex
\documentclass[12pt]{article}
\usepackage{amsmath, amssymb}

\title{LaTeX sample}
\author{Your name}
\date{\today}

\begin{document}
\maketitle

\section{Introduction}
This is a sample document using VS Code and LaTeX Workshop.

\section{Math}
Inline: $E=mc^2$.

Display:
\[
\int_0^\infty e^{-x}\, dx = 1
\]

\end{document}
```

5. 在 VS Code 中编译并预览，或使用外部 PDF 阅读器。

---
