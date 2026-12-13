# 如何编写 README

本文件说明本仓库中 README / 教程文档的书写约定，方便新同学快速上手并保持风格统一。

## 1. 基本结构

一个标准的教程文档包含以下部分：

```markdown
# 一级标题（文档主题）

一句话简介，说明这篇文档解决什么问题。

## 目录

1. [章节一](#章节一)
2. [章节二](#章节二)

---

## 章节一

正文内容……

## 常见问题排查

## 参考链接
```

要点：

- **一级标题**用 `#`，直接写主题，如 `# NuttX 驱动移植完整指南`。
- 开头写**一到两句话**的简介，方便读者快速判断这篇文档是否是自己需要的。
- 较长文档在开头列一个**目录（TOC）**，条目用有序列表并链接到对应标题。
- 用 `---` 分隔线把「简介 / 目录」与「正文」隔开。

## 2. 标题与目录锚点

Markdown 锚点由标题文字生成，中文标题保留原样，英文小写、空格转连字符：

```markdown
## NuttX 简介        →  #nuttx-简介
## 常见问题排查      →  #常见问题排查
```

VS Code 里装了 **Markdown All in One** 插件后，可以用命令面板（`Ctrl+Shift+P`）执行：

- `Markdown All in One: Create Table of Contents` —— 生成目录
- `Markdown All in One: Update Table of Contents` —— 更新目录

## 3. 表格

用于「文件索引」「参数对照」等场景：

```markdown
| File | What it covers |
|------|----------------|
| [`git.md`](dev_tools/git.md) | Install **git**, global user/email ... |
```

注意：

- 表格每行的**首尾都要有 `|`**，且列数要一致，否则 Markdown 渲染会错乱。
- 行内代码用反引号包裹，文件链接用方括号包住文件名、圆括号包住相对路径。
- 相对路径以**当前文件所在目录**为基准，例如从 `server_and_container/` 链接根目录下的文件要写 `../ubuntu_setup/ubuntu_setup.md`。
- 列内容过长时可以换行续写，但续行仍需以 `|` 开头。

## 4. 代码块

命令、脚本统一使用带语言标注的围栏代码块，方便语法高亮：

````markdown
```sh
sudo apt-get update
sudo apt-get install git
```

```bash
./setup-dev-env.sh
```

```json
{
  "registry-mirrors": ["https://docker.mirrors.ustc.edu.cn"]
}
```
````

常用标注：`sh` / `bash` / `python` / `json` / `c` / `cpp` / `cmake`。Shell 命令用 `sh`，Python 用 `python`，C/C++ 用 `c` / `cpp`。

## 5. 链接

- **外部链接**直接写完整 URL，建议用尖括号包裹，或者写成 `[说明文字](https://example.com)` 这样的形式。
- **仓库内文件**用相对路径链接，方便在 GitHub / VS Code 里直接跳转。
- 提交前建议自查一遍链接是否还有效：

```sh
# 检查所有 Markdown 相对链接是否存在
grep -rnoP '\]\(\K[^)#][^)]*' --include=*.md . \
  | grep -v ':http' \
  | while IFS=: read f l t; do
      p=$(dirname "$f")/$(echo "$t" | cut -d'#' -f1)
      [ -e "$p" ] || echo "BROKEN: $f:$l -> $t"
    done
```

## 6. 排版约定

| 项目 | 约定 |
|------|------|
| 缩进 | 统一 4 个空格（代码块内除外） |
| 中英文之间 | 留一个空格 |
| 标题层级 | 不跳级，`#` → `##` → `###` |
| 行尾空白 | 去掉 |
| 强调 | 术语、参数、命令用 `**粗体**` 或 `` `代码` ``，二者不要混用于同一处 |
| 术语大小写 | 技术名词保持官方写法：Ubuntu、GitHub、Git、PyTorch、ROS 2、NuttX、Zephyr、STM32、RealSense |

## 7. 提交前自查清单

- [ ] 标题层级连贯，没有跳级
- [ ] 目录（TOC）条目与实际章节一致，且锚点可跳转
- [ ] 所有相对链接指向的文件真实存在
- [ ] 代码块都标注了语言
- [ ] 命令可以直接复制执行（没有省略号或伪代码混入）
- [ ] `git status` 里没有误改动的无关文件
- [ ] 页面中英文两个版本都已存在：`docs/<path>.md`（英文）和 `docs/zh/<path>.md`（中文）

## 8. 参考

- Markdown 官方语法：https://www.markdownguide.org/basic-syntax/
- GitHub Markdown 语法：https://docs.github.com/en/get-started/writing-on-github
- VS Code 插件：见 [`dev_tools/vscode.md`](dev_tools/vscode.md)
