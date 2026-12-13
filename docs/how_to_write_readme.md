# How to Write a README

This page describes the conventions for writing READMEs and tutorials in this repository, so newcomers can get started quickly and the style stays consistent.

## 1. Basic Structure

A standard tutorial contains the following parts:

```markdown
# Top-level title (the topic of the document)

A one-sentence summary of the problem this document solves.

## Contents

1. [Section one](#section-one)
2. [Section two](#section-two)

---

## Section one

Body text...

## Troubleshooting

## References
```

Key points:

- Use `#` for the **top-level title** and state the topic directly, e.g. `# NuttX Driver Porting Guide`.
- Start with a **one- or two-sentence** summary so readers can quickly tell whether the document is what they need.
- For longer documents, put a **table of contents (TOC)** at the top as an ordered list linking to each heading.
- Use a `---` horizontal rule to separate the summary / TOC from the body.

## 2. Headings and TOC Anchors

Markdown anchors are generated from the heading text: Chinese characters are kept as-is, English is lowercased, and spaces become hyphens:

```markdown
## NuttX 简介        →  #nuttx-简介
## Troubleshooting   →  #troubleshooting
```

With the **Markdown All in One** extension installed in VS Code, you can run these from the Command Palette (`Ctrl+Shift+P`):

- `Markdown All in One: Create Table of Contents` — generate the TOC
- `Markdown All in One: Update Table of Contents` — update the TOC

## 3. Tables

Use tables for things like file indexes and parameter comparisons:

```markdown
| File | What it covers |
|------|----------------|
| [`git.md`](dev_tools/git.md) | Install **git**, global user/email ... |
```

Notes:

- Every table row must **start and end with `|`**, and all rows must have the same number of columns, or the Markdown will render incorrectly.
- Wrap inline code in backticks; for file links, put the file name in square brackets and the relative path in parentheses.
- Relative paths are resolved from **the directory of the current file**. For example, to link from `server_and_container/` to a page in another folder, write `../ubuntu_setup/ubuntu_setup.md`.
- Long cell content can continue on the next line, but the continuation line must still start with `|`.

## 4. Code Blocks

Put commands and scripts in fenced code blocks with a language tag for syntax highlighting:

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

Common tags: `sh` / `bash` / `python` / `json` / `c` / `cpp` / `cmake`. Use `sh` for shell commands, `python` for Python, and `c` / `cpp` for C/C++.

## 5. Links

- Write **external links** as full URLs, preferably wrapped in angle brackets or written as `[description](https://example.com)`.
- Link to **files in the repository** with relative paths, so they can be followed directly on GitHub or in VS Code.
- Before committing, check that your links still work:

```sh
# Check that every relative Markdown link exists
grep -rnoP '\]\(\K[^)#][^)]*' --include=*.md . \
  | grep -v ':http' \
  | while IFS=: read f l t; do
      p=$(dirname "$f")/$(echo "$t" | cut -d'#' -f1)
      [ -e "$p" ] || echo "BROKEN: $f:$l -> $t"
    done
```

## 6. Formatting Conventions

| Item | Convention |
|------|------------|
| Indentation | 4 spaces everywhere (except inside code blocks) |
| Between Chinese and English text | One space |
| Heading levels | Don't skip levels: `#` → `##` → `###` |
| Trailing whitespace | Remove it |
| Emphasis | Use `**bold**` or `` `code` `` for terms, parameters and commands, but not both on the same text |
| Capitalization of terms | Keep the official spelling of technical names: Ubuntu, GitHub, Git, PyTorch, ROS 2, NuttX, Zephyr, STM32, RealSense |

## 7. Pre-commit Checklist

- [ ] Heading levels are consistent, with no skipped levels
- [ ] TOC entries match the actual sections, and the anchors work
- [ ] Every relative link points to a file that exists
- [ ] Every code block has a language tag
- [ ] Commands can be copied and run directly (no ellipses or pseudo-code mixed in)
- [ ] `git status` shows no unrelated files changed by mistake
- [ ] The page exists in both languages: `docs/<path>.md` (English) and `docs/zh/<path>.md` (Chinese)

## 8. References

- Markdown basic syntax: https://www.markdownguide.org/basic-syntax/
- GitHub Markdown syntax: https://docs.github.com/en/get-started/writing-on-github
- VS Code extensions: see [`dev_tools/vscode.md`](dev_tools/vscode.md)
