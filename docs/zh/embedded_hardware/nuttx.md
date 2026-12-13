# NUTTX

## NuttX 配置
### app
https://nuttx.apache.org/docs/latest/guides/building_nuttx_with_app_out_of_src_tree.html#make-export
你可以替换整个 apps/ 目录。它不是操作系统的关键部分，apps/ 只是为了方便你开发应用而提供的，不应该限制你的任何做法。

要使用其他的 apps 目录，只需在顶层 nuttx/ 目录下执行 make menuconfig，然后在 .config 文件中重新定义 CONFIG_APPS_DIR，让它指向另一个自定义的应用目录。注意 CONFIG_APPS_DIR 是相对于顶层 nuttx/ 目录的相对路径。

你可以按需把旧 apps/ 目录中的任何部分复制到自定义的 apps 目录。相关说明见 NuttX Porting Guide 和 apps/README.md 文件。
