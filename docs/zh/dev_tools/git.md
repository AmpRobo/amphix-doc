- [安装 git](#安装-git)
- [设置用户名和邮箱](#设置用户名和邮箱)
- [生成 GitHub SSH 公钥](#生成-github-ssh-公钥)
- [Git 提交规范](#git-提交规范)
- [提交流程](#提交流程)
- [常用命令](#常用命令)


# 安装 git
```sudo apt-get install git```

# 设置用户名和邮箱
第一次使用 Git 时，需要设置用户名和邮箱，以便提交记录中显示。
```sh
# 设置全局用户名
git config --global user.name "YOUR_GITHUB_ID"
# 设置全局邮箱
git config --global user.email "YOUR_REGUSTER_EMAIL"
# 查看配置
git config --list
```

# 生成 GitHub SSH 公钥
参考下面的链接配置 SSH 公钥：https://docs.github.com/en/authentication
```sh
# 打开终端，粘贴下面的命令，把示例邮箱换成你的 GitHub 邮箱，然后连续按几次回车。
ssh-keygen -t ed25519 -C "your_email@example.com"
```
复制 .pub 文件中的内容，然后进入 GitHub ```Settings``` -> ```SSH and PGP keys```，点击 ```New SSH key```，为你的设备添加一个认证密钥（Authentication key）。

# Git 提交规范

## 提交信息格式
```
<type>: <subject>

<body>        # 可选
```
- 第一行（`<type>: <subject>`）必填，正文（body）可选。
- 标题行和正文之间空一行。

## 类型
| 类型 | 适用场景 | 示例 |
| --- | --- | --- |
| `feat` | 新增教程、页面、脚本或功能 | `feat: add nas setup guide` |
| `bug` | 修正错误：命令写错、链接失效、错别字、构建报错 | `bug: fix broken link in ros2 tutorial` |
| `update` | 补充或修改已有 `.md` 文件的内容 | `update: add daily sync steps to git guide` |
| `chore` | 重构、重命名或移动文件、清理，修改配置、主题或依赖 | `chore: move tutorials into category folders` |
| `ci` | 修改 GitHub Actions 工作流或部署流程 | `ci: upgrade Pages workflow to Node 22` |

- 只使用上表中的类型。Markdown 改动用 `update:`，不要用 `docs:`；修 bug 用 `bug:`，不要用 `fix:`。
- 如果一个改动同时符合多种类型，拆成多个提交，或者按主要改动选择类型。

## 标题（subject）
- 用英文、祈使语气书写：`add`、`fix`、`remove`，不要写 `added` / `adds`。
- 冒号后面恰好一个空格：`feat: add ...`，不要写成 `feat:add ...`。
- 首字母小写，结尾不加句号。
- 整个第一行不超过 72 个字符。
- 说清楚改了什么，不要只写 “update file” 或 “modify”：要写出具体的页面或主题。

## 正文（body）
- 当标题不足以说明改动时（例如改动较大，或原因不明显）添加正文。
- 说明改了**什么**以及**为什么**；多项改动用 `-` 列表逐条列出。
- 每行不超过 72 个字符。
- `Co-authored-by: Name <email>` 等尾注放在最后，前面空一行。

## 一次提交只做一件事
- 每个提交只包含一个逻辑上的改动；不要把无关的修改混在一起（例如新教程和配置改动）。
- 修改站点配置后，提交前先确认能构建成功（`npm run build`）。
- 不要提交密钥、本地编辑器设置或构建产物（`node_modules/`、`docs/.vitepress/dist/`、`docs/.vitepress/cache/`）。

## 示例
正确：
```
feat: add clash verge installation guide
bug: fix wrong apt package name in ros2 setup
update: add troubleshooting section to remote desktop guide
chore: rename site to amphix-doc
```
错误：
```
feat:add yolo_environment.md        # 冒号后没有空格
update stuff                        # 没有冒号，标题没有说明任何内容
Fix: Fixed the link.                # 类型首字母大写、过去时、结尾有句号
fix: link mistype                   # 应该用 bug: 而不是 fix:
```

带正文的提交示例：
```
feat: build documentation site with VitePress

- move tutorial content into docs/ as the VitePress source directory
- add VitePress config with sidebar, nav and local search
- add GitHub Actions workflow to build and deploy to gh-pages
```

# 提交流程
1. 用 SSH 从 GitHub 克隆仓库：
	```git clone xxxxxxxx```
2. 进入仓库目录，创建并切换到新分支：
	```git checkout -b feat/xxxxxxx```
3. 按照规范修改内容
4. 添加修改：
	```git add .```
5. 填写提交信息：
	```git commit -m "feat: xxxxxx"```
6. 把分支推送到 GitHub：
	```git push origin feat/xxxxxx```
7. 在 GitHub 上发起合并请求（Pull Request），说明改动内容并选择审核人。审核通过后确认合并，并删除该分支。
8. 从 `main` 更新本地仓库：
	```git pull origin main```

# 常用命令
```sh
# 克隆仓库
git clone https://github.com/用户名/仓库名.git
# 添加修改到暂存区
git add 文件名       # 添加单个文件
git add .           # 添加当前目录下所有修改
# 提交修改
git commit -m "提交说明"
# 推送到 GitHub
git push origin 分支名
# 拉取更新
git pull origin 分支名
# 分支管理
# 查看本地分支
git branch
# 创建新分支
git checkout -b 新分支名
# 切换分支
git checkout 分支名
# 合并分支
git merge 分支名
# 删除本地分支
git branch -d 分支名
# 删除远程分支
git push origin --delete 分支名
```
