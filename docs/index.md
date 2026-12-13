---
layout: home

hero:
  name: "Amphix-Doc"
  text: "Development environment setup, from scratch"
  tagline: Ubuntu configuration, embedded RTOS porting, servers and containers, and everyday developer tooling — all as step-by-step tutorials
  image:
    src: /logo.svg
    alt: Amphix-Doc

  actions:
    - theme: brand
      text: Get Started
      link: /ubuntu_setup/ubuntu_setup
    - theme: alt
      text: NuttX Driver Porting
      link: /embedded_hardware/nuttx_driver_porting_guide
    - theme: alt
      text: View on GitHub
      link: https://github.com/AmpRobo/amphix-doc

features:
  - icon: 🐧
    title: Ubuntu Setup
    details: The full setup flow from OS installation, shell basics and Git/GitHub to Anaconda, PyTorch, CUDA, YOLO and common software, with a one-shot initialization script.
    link: /ubuntu_setup/ubuntu_setup

  - icon: 🔌
    title: Embedded & RTOS
    details: Hands-on NuttX driver porting (using the ICM42688 as the example), Zephyr, STM32, Jetson Orin NX, Radxa boards and RealSense sensor setup.
    link: /embedded_hardware/nuttx_driver_porting_guide

  - icon: 🐳
    title: Server & Container
    details: Building a NAS on Ubuntu Server 24.04, deploying with Docker and Compose, Zerotier networking, and running RobotCAD / FreeCAD in containers.
    link: /server_and_container/nas_setup

  - icon: 🧰
    title: Everyday Dev Tools
    details: Git conventions and branch workflow, VS Code extensions, clang-format, xrdp remote desktop, serial port tools and website development.
    link: /dev_tools/git

  - icon: 🤖
    title: Robotics Libraries
    details: Building and verifying ROS 2 Jazzy, building the Pinocchio robotics library from source, and compiling Intel RealSense librealsense and its tools.
    link: /embedded_hardware/ros2

  - icon: 📖
    title: Contributing & Style Guide
    details: Conventions for writing the README and tutorials, table-of-contents anchors, table and code block formatting, and a pre-commit checklist.
    link: /how_to_write_readme

  - icon: 🚀
    title: How to Build This Site
    details: Every step to recreate a VitePress documentation site from scratch — environment, project skeleton, config, theme, GitHub Actions deployment, going live on Pages, and the daily editing workflow.
    link: /how_to_build_website
---
