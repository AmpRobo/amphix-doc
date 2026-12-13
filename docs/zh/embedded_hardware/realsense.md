从源码编译
1. 安装依赖
```sh
sudo apt-get update && sudo apt-get upgrade -y
sudo apt-get install -y git cmake libssl-dev libusb-1.0-0-dev pkg-config libgtk-3-dev \
     libglfw3-dev libgl1-mesa-dev libglu1-mesa-dev python3-dev python3-pip
```

3. 克隆 librealsense 仓库
```sh
git clone https://github.com/IntelRealSense/librealsense.git
cd librealsense
```

4. 准备内核模块（用于 USB 权限）
```sh
./scripts/setup_udev_rules.sh
```

5. 编译并安装
```sh
mkdir build && cd build
cmake .. -DBUILD_EXAMPLES=true -DCMAKE_BUILD_TYPE=Release
make -j$(nproc)
sudo make install
```

6. 重新编译内核模块（如有需要）
如果识别不到相机：
```sh
cd ../scripts/
./patch-realsense-ubuntu-lts.sh  # 为 Ubuntu LTS 打内核补丁
```

安装后检查
检查设备是否被识别：
```sh
lsusb | grep "Intel(R) RealSense"
```

运行 Viewer：
```sh
realsense-viewer
```
