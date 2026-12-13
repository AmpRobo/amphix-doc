# YOLO 环境
以下安装步骤以 python3.8.20、CUDA 12.4 和 conda 为例。
## 安装 Python 环境
安装所需的 Python 版本：
```sh
conda create -n my_env python=3.8.20
```

## 安装 torch 环境
torch 环境取决于 CUDA 的版本，请参考 torch 官网（https://pytorch.org/）：
```sh
conda install pytorch==2.4.1 torchvision==0.19.1 torchaudio==2.4.1 pytorch-cuda=12.4 -c pytorch -c nvidia
```

## 安装 Ultralytics
Ultralytics 可以直接用下面的 conda 或 pip 命令安装。如有需要，也可以从官方仓库（https://github.com/ultralytics/ultralytics）下载源码。
```sh
conda install ultrtalytics
```

## 安装 ONNX
ONNX 的版本需要与 yolo 和 torch 的版本匹配。以上面的例子为例：
```sh
conda install onnx==1.16.2 onnxruntime==1.19.2
```

## 可选软件包
polar
matplotlib
