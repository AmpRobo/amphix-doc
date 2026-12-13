# 远程桌面配置

远程控制使用 Xorg（许多 Ubuntu 版本的默认显示服务器）的 Ubuntu 桌面，最常见的做法是搭建 RDP（远程桌面协议）或 VNC（虚拟网络计算）服务器。最简单、兼容性最好的方式是用 xrdp 开启 RDP 连接，Windows、macOS 和 Linux 上的客户端都能很好地使用。

这种方式可以让你用标准的 RDP 客户端连接到 Ubuntu 机器上的一个新桌面会话，通常也是最快、最安全的选择。

## Ubuntu 端（服务端）

安装 xrdp。打开终端，运行以下命令安装 xrdp 和 xorgxrdp 软件包：
```sh
sudo apt update
sudo apt install xrdp xorgxrdp
```

确认 xrdp 正在运行。默认情况下 xrdp 服务会自动启动，可以用下面的命令查看状态：
```sh
sudo systemctl status xrdp
```

如果服务未运行，启动并设为开机自启：
```sh
sudo systemctl enable xrdp
sudo systemctl start xrdp
```

配置防火墙。RDP 使用 3389 端口，在 Ubuntu 防火墙（ufw）中放行该端口：
```sh
sudo ufw allow 3389
```

重启 xrdp 服务：
```sh
sudo systemctl restart xrdp
```

## 客户端（Windows、macOS 或 Linux）

用 RDP 客户端连接 Ubuntu 机器的 IP 地址。
Windows：在开始菜单中搜索“远程桌面连接”。
macOS：在 App Store 下载 “Microsoft Remote Desktop”。
Linux：使用 remmina 等客户端。
在 xrdp 登录界面，会话类型选择 “Xorg”。
输入 Ubuntu 账户的 `username` 和 `password`，点击 “OK”。
