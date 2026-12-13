# 安装 clang-format
如果还没有安装 clang-format，先在终端里安装：
```sh
sudo apt-get update
sudo apt-get install clang-format
```

# 基本用法
clang-format 可以格式化单个文件，也可以格式化整个目录的代码。默认情况下，clang-format 会尝试从现有代码推断代码风格，你也可以显式指定风格。

格式化一个文件，只需运行：
```
clang-format -i filename.cpp
```
```-i``` 参数表示“原地”格式化，即直接修改该文件。

# 指定风格
clang-format 支持多种预定义的代码风格，可以用 -style 选项指定：
LLVM: ```clang-format -style=llvm -i filename.cpp```
Google: ```clang-format -style=google -i filename.cpp```
Mozilla: ```clang-format -style=mozilla -i filename.cpp```
WebKit: ```clang-format -style=webkit -i filename.cpp```
Microsoft: ```clang-format -style=microsoft -i filename.cpp```

# 创建 .clang-format 文件
在项目根目录创建 .clang-format 配置文件，即可定义自定义格式规则。clang-format 格式化代码时会自动使用这个文件。

生成一个基础的 .clang-format 文件：
```clang-format -style=llvm -dump-config > .clang-format```
这会输出 LLVM 风格的默认配置，你可以按自己的喜好编辑这个文件。

# 格式化目录下的所有文件
如果想格式化某个目录下所有的 .cpp 和 .h 文件，可以用 find 命令递归地对所有文件执行 clang-format：
```
find . -name '*.cpp' -o -name '*.h' | xargs clang-format -i
```
