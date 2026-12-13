# ROS2

## ROS2 安装

### 使用脚本安装
添加执行权限：
`chmod +x install_ros2.sh`
运行：
`./install_ros2.sh`

### 分步安装
参考：https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html
```sh
sudo apt install software-properties-common
sudo add-apt-repository universe

sudo apt update && sudo apt install curl -y
sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg

echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(. /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

sudo apt update
sudo apt upgrade
sudo apt install ros-humble-desktop
sudo apt install ros-dev-tools

echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
. ~/.bashrc

# 用下面的命令检查 ROS2 是否安装成功
ros2 run demo_nodes_cpp talker
```

## 构建功能包

### 创建功能包
```sh
ros2 pkg create new_package_name --build-type ament_cmake --license Apache-2.0 --dependencies rclcpp std_msgs
```

### 安装 colcon
```sh
sudo apt install python3-colcon-common-extensions
# 测试
mkdir -p ~/ros2_ws/src
cd ros2_ws/
colcon build
```

### 如何构建
```sh
colcon build --symlink-install --parallel-workers 2
```

### 只构建指定的功能包
```sh
colcon build --symlink-install --packages-select my_package
```

## ROS 相关命令
检查 ROS2 是否安装成功：
```sh
ros2 --version
```
## ROS2 教程
### 如何在节点中创建消息
