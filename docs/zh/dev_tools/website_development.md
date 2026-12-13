### 安装 Node.js
```sh
sudo apt update && sudo apt install -y nodejs npm
sudo apt install cmdtest
```

### 网站模板
https://github.com/issaafalkattan/React-Landing-Page-Template

## 使用说明
### 安装依赖

根据项目使用的包管理器选择：
如果看到 package-lock.json → 使用 npm：
```sh
npm install
```

如果想托管构建后的静态版本，
先构建项目：
```sh
npm run build
```

然后有两种打开方式：
最简单的方式：安装 serve 并启动本地服务器：
```sh
npm install -g serve
serve -s build
```

启动网站测试：
```sh
npm start
```
