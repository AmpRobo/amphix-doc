- [Install git](#install-git)
- [Setting your user name and email address](#setting-your-user-name-and-email-address)
- [Generate Github SSH public key](#generate-github-ssh-public-key)
- [Rules for Git commit](#rules-for-git-commit)
- [Submission process](#submission-process)
- [Common used command](#common-used-command)


# Install git
```sudo apt-get install git```

# Setting your user name and email address
第一次使用 Git 时，需要设置用户名和邮箱，以便提交记录中显示
```sh
# Set global user name
git config --global user.name "YOUR_GITHUB_ID"
# Set global email address
git config --global user.email "YOUR_REGUSTER_EMAIL"
# Check configuration
git config --list
```

# Generate Github SSH public key
Use the URL below to set the public key for SSH: https://docs.github.com/en/authentication
```sh
# Open Terminal. Paste the text below, replacing the email used in the example with your GitHub email address. Then press several times of "Enter".
ssh-keygen -t ed25519 -C "your_email@example.com"
```
Copy the content in .pub file. Then go to Github ```Settings``` -> ```SSH and PGP keys```, and click ```New SSH key``` to generate an Authentication key for your device.

# Rules for Git commit

## Message format
```
<type>: <subject>

<body>        # optional
```
- The first line (`<type>: <subject>`) is required; the body is optional.
- Leave one blank line between the subject and the body.

## Types
| Type | When to use | Example |
| --- | --- | --- |
| `feat` | Add a new tutorial, page, script or feature | `feat: add nas setup guide` |
| `bug` | Fix a mistake: wrong command, broken link, typo, build error | `bug: fix broken link in ros2 tutorial` |
| `update` | Add to or revise the content of an existing `.md` file | `update: add daily sync steps to git guide` |
| `chore` | Refactor, rename or move files, clean up, change configuration, theme or dependencies | `chore: move tutorials into category folders` |
| `ci` | Change the GitHub Actions workflow or the deployment | `ci: upgrade Pages workflow to Node 22` |

- Use only the types above. Markdown changes use `update:`, not `docs:`; bug fixes use `bug:`, not `fix:`.
- If a change fits more than one type, split it into several commits, or pick the type of the main change.

## Subject
- Write in English, in the imperative mood: `add`, `fix`, `remove`, not `added` / `adds`.
- Put exactly one space after the colon: `feat: add ...`, not `feat:add ...`.
- Start with a lowercase letter and do not end with a period.
- Keep the whole first line within 72 characters.
- Say what changed, not "update file" or "modify": name the page or topic.

## Body
- Add a body when the subject alone does not explain the change, e.g. a large change or a non-obvious reason.
- Explain **what** changed and **why**; list several changes as `-` bullets.
- Wrap lines at 72 characters.
- Put trailers such as `Co-authored-by: Name <email>` at the end, after a blank line.

## One change per commit
- Each commit holds one logical change; do not mix unrelated edits (e.g. a new tutorial and a config change).
- Check the build (`npm run build`) before committing changes to the site configuration.
- Do not commit secrets, local editor settings or build output (`node_modules/`, `docs/.vitepress/dist/`, `docs/.vitepress/cache/`).

## Examples
Good:
```
feat: add clash verge installation guide
bug: fix wrong apt package name in ros2 setup
update: add troubleshooting section to remote desktop guide
chore: rename site to amphix-doc
```
Bad:
```
feat:add yolo_environment.md        # no space after colon
update stuff                        # no colon, subject says nothing
Fix: Fixed the link.                # capitalized type, past tense, trailing period
fix: link mistype                   # use bug: instead of fix:
```

A commit with a body:
```
feat: build documentation site with VitePress

- move tutorial content into docs/ as the VitePress source directory
- add VitePress config with sidebar, nav and local search
- add GitHub Actions workflow to build and deploy to gh-pages
```

# Submission process
1. Clone repository from github using ssh:
	```git clone xxxxxxxx```
2. Go to the repository directory, create and switch a new branch：
	```git checkout -b feat/xxxxxxx```
3. Modify the content according to the rules
4. Add your modifications and submit:
	```git add .```
5. Add you commit content:
	```git commit -m "feat: xxxxxx"```
6. Upload the modification branch to the github:
	```git push origin feat/xxxxxx```
7. Submit the merger request on GitHub, note the changes, and select the verifier. After the review is passed, confirm the merge and delete the branch.
8. Update your local repository from `main`:
	```git pull origin main```

# Common used command
```sh
# 克隆仓库
git clone https://github.com/用户名/仓库名.git
# 添加修改暂存区
git add 文件名       # 添加单个文件
git add .           # 添加当前目录下所有修改
# 提交修改
git commit -m "提交说明"
#推送到github
git push origin 分支名
#拉取更新
git pull origin 分支名
#分支管理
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
