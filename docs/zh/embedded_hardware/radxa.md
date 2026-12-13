# Radxa 单板计算机

## 将 U-Boot 安装到 SD 卡或 eMMC
用下面的命令把最新版本的引导程序安装到 eMMC：
```sh
sudo u-boot-install /dev/mmcblk0
```

## 在 Linux 下把 Ubuntu 安装到 eMMC
ubuntu-rockchip-install 命令可以把当前正在运行的系统复制到 eMMC。
```sh
sudo ubuntu-rockchip-install /dev/mmcblk0
```

## Radxa Zero 3W
Ubuntu Noble 24.04 LTS

## Radxa Zero 3E
Ubuntu Noble 24.04 LTS

ROS2 Rolling 或 Jazzy

## 参考
https://netplan.readthedocs.io/en/latest/netplan-yaml/#properties-for-device-type-wifis
https://github.com/Joshua-Riek/ubuntu-rockchip/wiki/Ubuntu-24.04-LTS
https://wiki.radxa.com/Rock3/Debian/device-tree-overlays
