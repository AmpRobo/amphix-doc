# Nvidia Jetson Orin NX

## 硬件介绍
主板：
https://www.waveshare.com/wiki/JETSON-ORIN-NX-16G-DEV-KIT
键盘：
ThinkPad TrackPoint Keyboard II
显示器：
GeChic Corporation 15.6inch On-Lap T151A FHD 1920x1080 IPS 10 Touch

## 使用 SDK Manager 安装和更新系统
https://docs.isarsoft.com/administration/install-jetpack/

## 修改 systemd 休眠设置
Nvidia Jetson Orin NX 进入挂起（深度休眠）后无法唤醒，因此用下面的方法禁用深度休眠。

可以调整 systemd 的休眠设置，避免进入深度休眠。编辑 sleep.conf 文件：
bash
```sh
sudo nano /etc/systemd/sleep.conf
```
添加或修改下面这一行，防止系统进入更深的电源状态：
plaintext
```sh
SuspendMode=freeze
```
设置 SuspendMode=freeze 会让系统使用更轻量的休眠模式，断电程度不像深度休眠那么深。
