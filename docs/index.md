---
layout: home

hero:
  name: "Beginner Developer Tutorial"
  text: "从零开始的开发环境搭建指南"
  tagline: Ubuntu 系统配置、嵌入式 RTOS 移植、服务器与容器化、日常开发工具链，一站式 step-by-step 教程"
  image:
    src: /logo.svg
    alt: Beginner Developer Tutorial

  actions:
    - theme: brand
      text: 开始阅读
      link: /ubuntu_setup/ubuntu_setup
    - theme: alt
      text: NuttX 驱动移植
      link: /embedded_hardware/nuttx_driver_porting_guide
    - theme: alt
      text: View on GitHub
      link: https://github.com/AmpRobo/beginner_developer_tutorial

features:
  - icon: 🐧
    title: Ubuntu 环境搭建
    details: 从系统安装、Shell 基础、Git/GitHub，到 Anaconda、PyTorch、CUDA、YOLO 与常用软件的完整配置流程，附带一键初始化脚本。
    link: /ubuntu_setup/ubuntu_setup

  - icon: 🔌
    title: 嵌入式与 RTOS
    details: NuttX 驱动移植实战（以 ICM42688 为例）、Zephyr、STM32、Jetson Orin NX、Radxa 单板与 RealSense 传感器配置。
    link: /embedded_hardware/nuttx_driver_porting_guide

  - icon: 🐳
    title: 服务器与容器
    details: Ubuntu Server 24.04 NAS 搭建、Docker 与 Compose 部署、Zerotier 组网，以及 RobotCAD / FreeCAD 容器化运行方案。
    link: /server_and_container/nas_setup

  - icon: 🧰
    title: 开发日常工具
    details: Git 规范与分支流程、VS Code 插件、clang-format 代码格式化、xrdp 远程桌面、串口助手与网站开发。
    link: /dev_tools/git

  - icon: 🤖
    title: 机器人与算法库
    details: ROS 2 Jazzy 编译与验证、Pinocchio 机器人学库从源码构建、Intel RealSense librealsense 编译与标定工具。
    link: /embedded_hardware/ros2

  - icon: 📖
    title: 贡献与写作规范
    details: 仓库 README 与教程文档的书写约定、目录锚点规则、表格与代码块格式，以及提交前的自查清单。
    link: /how_to_write_readme

  - icon: 🚀
    title: 如何搭建本网站
    details: 从零复刻一个 VitePress 文档站的完整步骤：环境准备、项目骨架、配置、主题、GitHub Actions 部署与 Pages 上线，以及日常修改流程。
    link: /how_to_build_website
---
