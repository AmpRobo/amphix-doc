# 在 Ubuntu Server 24.04 上搭建 NAS 固态硬盘存储

## 安装依赖
### 通用工具
```sh
sudo apt-get install git fdisk net-tools dkms build-essential rsnapshot linux-headers-$(uname -r) network-manager rfkill iftop
```
### Docker
```sh
# 安装 docker
curl -fsSL https://get.docker.com | sudo sh

# 检查版本
docker --version

# 加入 docker 用户组
sudo usermod -aG docker $USER

# 重新登录
newgrp docker

# 测试
docker run hello-world

# 检查 Docker Compose 是否已安装
docker compose version

# 如果没有输出，则安装
sudo apt install docker-compose-plugin
```
### Zerotier
```sh
# 安装
curl -s https://install.zerotier.com | sudo bash

# 查看状态
sudo zerotier-cli info
```

## 配置固态硬盘

本节内容包括：
1. 识别新的固态硬盘
2. 创建分区表
3. 格式化固态硬盘
4. 挂载固态硬盘
5. 配置自动挂载
6. 访问已挂载的存储
7. 配置 USB 无线网卡

### 1. 识别固态硬盘

```bash
lsblk
```

或

```bash
sudo fdisk -l
```

示例：

```text
NAME   SIZE TYPE
sda    500G disk
sdb      2T disk
```

假设新的固态硬盘是 `/dev/sdb`。

### 2. 创建 GPT 分区

```bash
sudo fdisk /dev/sdb
```

在 `fdisk` 中依次输入：

```text
g
n
<Enter>
<Enter>
<Enter>
w
```

这样会创建出 `/dev/sdb1`。

验证：

```bash
lsblk
```

### 3. 格式化固态硬盘

```bash
sudo mkfs.ext4 /dev/sdb1
```

### 4. 创建挂载点

```bash
sudo mkdir -p /mnt/data
```
### 5. 挂载固态硬盘

```bash
sudo mount /dev/sdb1 /mnt/data
```

验证：

```bash
df -h
lsblk -f
```

### 6. 配置自动挂载

获取 UUID：

```bash
sudo blkid /dev/sdb1
```

编辑 fstab：

```bash
sudo nano /etc/fstab
```

添加：

```text
UUID=<your-uuid> /mnt/data ext4 defaults,nofail 0 2
```

测试：

```bash
sudo mount -a
```

### 7. 访问固态硬盘

```bash
cd /mnt/data
ls
```

查看挂载位置：

```bash
lsblk -f
```
---
## 配置私有云

### 配置 Zerotier
#### 创建 Zerotier 网络
1. 登录 ZeroTier Central：https://my.zerotier.com
2. 创建网络
3. 获取 Network ID：8056c2e21cxxxxxx
#### 将电脑加入 Zerotier 网络
```sh
# 将电脑加入 Zerotier 网络
sudo zerotier-cli join 8056c2e21cxxxxxx

# 查看状态
sudo zerotier-cli listnetworks

# 回到 ZeroTier Central，在 'Members' 中点击 'Auth' 授权该设备

# 查看 IP
ip addr
# 例如
10.147.20.5
```
### Nextcloud

```sh
# 通过 snap 安装
sudo snap install nextcloud
# 初始化并创建管理员账号（建议直接用 IP 从网页访问）
sudo nextcloud.manual-install admin 'admin'

# 查看 IP
sudo nextcloud.occ config:system:get trusted_domains
# 你会看到类似下面的内容：
# 0 => localhost
# 1 => 192.168.3.221
# 2 => 10.181.44.10
# 设置公网 IP
sudo nextcloud.occ config:system:set trusted_domains 1 --value=ZIMABOARD_IP

# 查看存储目录
sudo nextcloud.occ config:system:get datadirectory
# 输出类似：/var/snap/nextcloud/common/nextcloud/data

# 停止 nextcloud
sudo snap stop nextcloud
# 创建目录
sudo mkdir -p /mnt/data/nextcloud/data
# 允许访问外接磁盘
sudo snap connect nextcloud:removable-media

# 编辑配置文件
sudo nano /var/snap/nextcloud/current/nextcloud/config/config.php
# 找到 "'datadirectory' => '/var/snap/nextcloud/common/nextcloud/data',"，改为
'datadirectory' => '/mnt/data/nextcloud/data',
# 修改访问权限
sudo chown -R root:www-data /mnt/data/nextcloud/data
sudo chmod -R 750 /mnt/data/nextcloud/data

# 启动 Nextcloud
sudo snap start nextcloud
# 再次确认目录路径
sudo nextcloud.occ config:system:get datadirectory
```
<!-- ```sh
# Create folder
mkdir ~/nextcloud
cd ~/nextcloud

# Create config file
nano compose.yml

# Start up Nextcloud
docker compose up -d

# Check status
docker ps
```
compose.yml:
```sh
services:

  db:
    image: mariadb:11
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: rootpass
      MYSQL_DATABASE: nextcloud
      MYSQL_USER: nextcloud
      MYSQL_PASSWORD: nextcloudpass

    volumes:
      - db:/var/lib/mysql

  app:
    image: nextcloud
    restart: always
    ports:
      - "8081:80"

    environment:
      MYSQL_DATABASE: nextcloud
      MYSQL_USER: nextcloud
      MYSQL_PASSWORD: nextcloudpass
      MYSQL_HOST: db

    volumes:
      - /mnt/data/nextcloud:/var/www/html

volumes:
  db:
``` -->
首次登录并创建账号：
```sh
# 打开浏览器，输入
http://ZIMABOARD_IP
```

## 配置自动备份

### 配置 rsnapshot
这里使用两块 SATA 固态硬盘，数据每天同步备份一次：
```sh
SSD1: /mnt/data
SSD2: /mnt/backup
```

```sh
# 修改配置文件
sudo nano /etc/rsnapshot.conf

# 把
snapshot_root   /var/cache/rsnapshot/
# 改为
snapshot_root   /mnt/backup/rsnapshot/

# 修改
retain  daily   7
retain  weekly  4
retain  monthly 3

cmd_rsync      /usr/bin/rsync

# 把
backup  /home/          localhost/
# 改为
backup  /mnt/data/      data/

# 检查配置
sudo rsnapshot configtest
# 输出
Syntax OK

# 手动执行
sudo rsnapshot daily
tree -L 2 /mnt/backup/rsnapshot
#rsnapshot
#└── daily.0
#    └── data

# 检查
du -sh /mnt/backup/rsnapshot
```

### 自动同步
使用 Ubuntu 24.04 的 systemd 定时器
```sh
# 创建服务
sudo nano /etc/systemd/system/rsnapshot-daily.service
# 在 rsnapshot-daily.service 中添加以下内容
[Unit]
Description=rsnapshot daily backup

[Service]
Type=oneshot
ExecStart=/usr/bin/rsnapshot daily

# 创建定时器
sudo nano /etc/systemd/system/rsnapshot-daily.timer
# 在 rsnapshot-daily.timer 中添加以下内容
[Unit]
Description=Run rsnapshot daily

[Timer]
OnCalendar=03:00
Persistent=true

[Install]
WantedBy=timers.target

# 启动服务
sudo systemctl daemon-reload
sudo systemctl enable rsnapshot-daily.timer
sudo systemctl start rsnapshot-daily.timer

# 检查
systemctl list-timers
```

如何恢复文件
```sh
# 如果删除了
/mnt/data/report.docx
# 用下面的命令恢复
cp /mnt/backup/rsnapshot/daily.1/data/report.docx /mnt/data/
```

1TB 固态硬盘的推荐保留策略（假设 SSD2 也是 1TB）：
```sh
retain daily 7
retain weekly 4
retain monthly 2
```

一个更稳妥的配置。在 `/etc/rsnapshot.conf` 中增加：
```sh
link_dest 1
```

并确保备份项为：
```sh
backup /mnt/data/ data/
```

然后在同步前先确认备份盘已挂载：
```sh
mountpoint -q /mnt/backup || exit 1
```

这样可以避免 SSD2 掉线时把数据写到系统盘的目录里。

---
## 配置 USB 无线网卡

识别网卡：

```bash
lsusb
ip link
```

检查驱动：

```bash
sudo dmesg | grep -iE "wifi|wlan|80211|firmware"
sudo lshw -C network
```

扫描无线网络：

```bash
nmcli device wifi list
```

如有需要，安装 NetworkManager：

```bash
sudo apt update
sudo apt install network-manager
sudo systemctl enable --now NetworkManager
```

连接：

```bash
nmcli device wifi connect "YourSSID" password "YourPassword"
```

验证：

```bash
nmcli connection show --active
ip addr
```

---

## 常用诊断命令

存储：

```bash
lsblk
lsblk -f
df -h
sudo blkid
```

无线网络：

```bash
lsusb
ip link
iw dev
nmcli device wifi list
```
