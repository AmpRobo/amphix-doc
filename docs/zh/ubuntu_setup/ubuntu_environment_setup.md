- [Github](#github)
  - [Github SSH 公钥](#github-ssh-公钥)
  - [Github 子模块](#github-子模块)
- [ssh](#ssh)
  - [安装 OpenSSH 服务端](#安装-openssh-服务端)
  - [配置防火墙（如已启用）](#配置防火墙-如已启用)
  - [编辑 SSH 配置文件](#编辑-ssh-配置文件)
- [安装输入法](#安装输入法)
- [安装 Texstudio 和 texlive](#安装-texstudio-和-texlive)
  - [安装](#安装)
  - [界面配置](#界面配置)
    - [加载配置文件](#加载配置文件)
    - [暗色 IDE](#暗色-ide)
- [OpenGL](#opengl)
  - [安装基础 OpenGL 软件包](#安装基础-opengl-软件包)
  - [验证安装](#验证安装)
- [eGPU](#egpu)


## Github
### Github SSH 公钥
参考下面的链接配置 SSH 公钥：https://docs.github.com/en/authentication
```sh
cd ~/.ssh
ssh-keygen -t rsa -f id_rsa_github
gedit ~/.ssh/id_rsa_github.pub
```

### Github 子模块
```sh
# 添加子模块
git submodule add https://github.com/raspberrypi/pico-examples.git pico-examples
# 移除子模块
git rm --cached pico-examples
```

## ssh
### 安装 OpenSSH 服务端
Ubuntu Server 默认没有安装 SSH，需要手动安装。
```sh
sudo apt-get update && sudo apt-get install openssh-server -y
# 安装完成后，确认 SSH 服务正在运行：
sudo systemctl status ssh
# 如果服务未运行，启动并设为开机自启：
sudo systemctl enable --now ssh
```
### 配置防火墙（如已启用）
如果启用了 UFW（Uncomplicated Firewall），需要放行 SSH 连接：
```sh
sudo ufw allow ssh
sudo ufw enable   # 如果防火墙尚未启用，则启用它
sudo ufw status   # 查看防火墙规则
```
SSH 默认使用 22 端口。如果你修改了端口，改为放行对应的端口：
```sh
sudo ufw delete allow 22/tcp  # 以 SSH 使用 2222 端口为例
sudo ufw allow 2222/tcp  # 以 SSH 使用 2222 端口为例
```

### 编辑 SSH 配置文件
用 nano 或你习惯的文本编辑器打开 SSH 守护进程的配置文件：
```sh
sudo nano /etc/ssh/sshd_config
# 取消注释（去掉 #），并把 22 改成新的端口，例如：
# Port 22
```
开启 SSH 终端的彩色输出，在 `~/.bashrc` 中添加以下几行：
```sh
alias ls='ls --color=auto'  # Linux
alias ls='ls -G'            # macOS
export CLICOLOR=1           # macOS 启用颜色
export LSCOLORS="ExGxFxdaCxDaDahbadacec"  # macOS 颜色方案
alias grep='grep --color=auto'
export TERM=xterm-256color
export PS1='\[\e[1;32m\]\u@\h:\w\$\[\e[0m\] '  # 绿色提示符
```


## 安装输入法
```sh
# 删除 ibus
sudo apt purge ibus
sudo apt-get update
# 安装中文输入法
sudo apt install fcitx5 fcitx5-chinese-addons fcitx5-rime
# 安装日文输入法
sudo apt install fcitx5-mozc
# 配置
im-config -n fcitx5
# 把 fcitx5 加入开机自启
mkdir -p ~/.config/autostart
nano ~/.config/autostart/fcitx5.desktop
# 在文件中添加以下内容
[Desktop Entry]
Type=Application
Exec=fcitx5 -d
Hidden=false
NoDisplay=false
X-GNOME-Autostart-enabled=true
Name=Fcitx5
Comment=Input Method
```


## 安装 Texstudio 和 texlive
### 安装
```sh
# 在 Snap 商店安装 Texstudio 编辑器，然后在终端中安装 texlive：
sudo apt-get install texlive-full
# 安装时会显示 Pregenerating ConTeXt MarkIV format. This may take some time...
# 连续按回车键约 10 次，安装就会继续进行。
```
### 界面配置
#### 加载配置文件

菜单栏 -> 点击 `Options` -> 点击 `Load Profile...`


#### 暗色 IDE

这个配置最初只是为了替换文本编辑器的配色，但后来发现 `TeXstudio` 自带多种暗色 IDE 主题，于是也加了进来。
你可以只修改文本编辑器的配色，也可以同时修改文本编辑器配色和 IDE 主题。
切换到暗色 IDE 主题：

1. 菜单栏 -> 点击 `Options` -> 点击 `Configure TeXstudio...`
2. 在 Configure TeXstudio 窗口中点击 `General` 选项卡。
3. 在 `Appereance` 分组中选择你喜欢的样式
4. 在 `Color Scheme` 中选择 `Modern - dark`
5. 点击 OK，大多数情况下不需要重启 TeXstudio
6. 如果 TeXstudio 没有完全变暗，重复第 1 步并继续后面的步骤；如果已经变暗，重启 TeXstudio 即可
7. 勾选左下角的 `Show Advanced Options` 复选框
8. 在 `General` 选项卡的 `Appereance` 分组中，勾选 `Ignore Most System Colors` 复选框
9. 重启 TeXstudio

接下来就可以修改文本编辑器的配色了。

## OpenGL
### 安装基础 OpenGL 软件包
```sh
sudo apt update
sudo apt install mesa-utils libgl1-mesa-dev libglu1-mesa-dev freeglut3-dev
```

### 验证安装
检查 OpenGL 是否正常工作：
```sh
glxinfo | grep "OpenGL version"
```

## eGPU
```sh
sudo apt update
sudo apt install bolt thunderbolt-tools
```
NVIDIA 显卡：
```sh
sudo ubuntu-drivers autoinstall  # 自动安装推荐驱动
sudo reboot
sudo usermod -aG video,plugdev $USER  # 确保用户属于 video 和 plugdev 组
nvidia-smi  # 检查 NVIDIA 驱动
```
AMD 显卡：
```sh
sudo apt install mesa-utils mesa-vulkan-drivers
```

授权设备。使用 `boltctl` 命令列出设备：
```sh
sudo boltctl list
```
授权设备：
```sh
sudo boltctl authorize <device UUID>
```

检查 GPU。检查 PCI 设备：
```sh
lspci | grep -i vga  # 应显示 eGPU 的显卡信息
```
检查驱动安装情况：
```sh
lsmod | grep -i nvidia  # 或 amdgpu
```

选择显示输出。使用 PRIME Offload（NVIDIA）：
```sh
sudo prime-select on-demand  # 混合模式
```

故障排查
```sh
# 创建文件：
sudo nano /etc/modprobe.d/nvidia-timeout.conf
# 添加下面这行：
options nvidia NVreg_RegistryDwords="RmPowerOnTimeout=60000"
# 重新加载 NVIDIA 模块
sudo rmmod nvidia_drm nvidia_modeset nvidia_uvm nvidia
sudo modprobe nvidia
sudo reboot
```
