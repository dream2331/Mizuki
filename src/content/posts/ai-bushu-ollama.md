---
title: 本地部署 AI 大模型：Ollama + Open WebUI 零基础教程
published: 2026-12-05
description: 想在自己电脑上跑大模型又不想折腾环境？Ollama 是目前最省心的方案，这篇从装好到网页界面聊天，一步步来。
tags: [AI, Ollama, 本地部署, 教程]
category: AI 部署
draft: false
---

想在自己电脑上跑大模型，又不想折腾 CUDA 和 Python 环境？Ollama 是目前最省心的方案：一条命令装好，一条命令拉模型，再配个网页界面就能用。这篇从零开始。

## 一、准备条件

- Windows 10/11、macOS 或 Linux 都行
- 有独立显卡最好，没有也能跑小模型
- 内存至少 8GB，想跑 7B 级别的模型建议 16GB 以上

显存参考（大致）：

| 模型规模 | 显存需求 |
|---|---|
| 1.5B / 3B | 4GB 左右 |
| 7B / 8B | 8GB 左右 |
| 14B | 12GB 以上 |

## 二、安装 Ollama

打开官网 https://ollama.com 下载对应系统的安装包，双击安装。

装完后打开终端，确认：

```bash
ollama -v
```

能输出版本号就说明装好了。

## 三、拉取并运行模型

以通义千问的 7B 模型为例：

```bash
ollama run qwen2.5:7b
```

第一次运行会自动下载模型文件，几个 GB，等它下完就会进入对话界面。输入问题，回车就能聊。

其他常用模型：

```bash
ollama run llama3.1:8b
ollama run deepseek-r1:8b
ollama run gemma2:9b
```

查看本地已有的模型：

```bash
ollama list
```

## 四、安装网页界面 Open WebUI

Ollama 自带的终端对话够用，但界面太素。Open WebUI 是一个开源的网页版聊天界面，支持多模型切换、历史记录、文档上传。

最省事的装法是 Docker：

```bash
docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main
```

装完浏览器打开：

```
http://localhost:3000
```

第一次访问需要注册一个管理员账号，随便填。

### 连不上 Ollama 怎么办

Open WebUI 默认会去找 `host.docker.internal:11434`。如果连不上，检查：

1. Ollama 是否在运行：浏览器打开 `http://localhost:11434` 应该能看到 `Ollama is running`
2. Windows 防火墙有没有拦 11434 端口

## 五、把 Ollama 暴露到局域网（可选）

默认 Ollama 只监听本机。想让手机、平板也能用：

Windows 设置环境变量：

```
OLLAMA_HOST=0.0.0.0:11434
```

然后重启 Ollama 服务。手机浏览器访问 `http://电脑IP:3000` 就能用网页界面。

注意：暴露到公网一定要加认证或者反向代理，别裸奔。

## 六、常见问题

### 下载模型太慢

Ollama 的模型走的是官方源。国内网络慢的话，可以配置镜像，或者用 `ollama pull` 分段重试。

### 显存不够，模型跑不动

换更小的量化版本，比如 `qwen2.5:3b` 或者带 `q4` 后缀的模型。宁可跑小模型，也别硬上大模型然后爆显存。

### 生成速度很慢

没走 GPU，在用 CPU 推理。确认 Ollama 日志里有没有识别到显卡。N 卡用户装好驱动即可，Ollama 会自动用 CUDA。

### 对话很蠢

7B 以下的模型本来就有限。想要好一点的效果，至少 8B 起步，或者直接用云端 API。本地部署的意义是隐私和免费，不是追上 GPT-4。

## 七、下一步

- 接 API 用自己的程序调用：`http://localhost:11434/v1`，兼容 OpenAI 格式
- 试试 embedding 模型，做本地知识库
- 折腾 ComfyUI，本地出图

---

这套流程跑通之后，你就有完全离线的 AI 助手了。下一篇写怎么把本地模型接进自己的项目里。
