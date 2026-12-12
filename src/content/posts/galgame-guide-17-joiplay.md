---
title: "JoiPlay 教程：安卓玩 Ren'Py 和 RPG Maker"
published: 2026-12-12
description: "JoiPlay 是安卓上运行 Ren'Py 和 RPG Maker 游戏的模拟器，插件丰富、配置灵活。安装、插件、导入、常见报错完整讲。"
tags: ["galgame", "手机", "JoiPlay", "模拟器"]
category: "Galgame 教程"
image: "/assets/desktop-banner/banner-3.webp"
draft: false
---

JoiPlay 是安卓上的「多引擎模拟器」，主打 Ren'Py 和 RPG Maker 系游戏。

如果你的游戏目录里有 `game/` 文件夹和一堆 `.rpy` 文件，这篇适合你。

## 一、JoiPlay 能跑什么

### 主要支持

- **Ren'Py**：欧美和中日独立作品的主流引擎
- **RPG Maker**：XP / VX / VX Ace / MV / MZ（需要对应插件）

### 需要插件

JoiPlay 本体只提供基础框架，具体引擎要靠插件：

| 插件 | 作用 |
|---|---|
| Ren'Py Plugin | 跑 Ren'Py 游戏 |
| RPG Maker Plugin | 跑 RPG Maker 游戏 |
| HTML Plugin | 跑 HTML 游戏 |
| 其他 | 看社区 |

**插件必须和本体版本匹配**，这是新手最容易踩的坑。

## 二、下载与安装

### 本体

- 官网 / 社区渠道下载 JoiPlay APK
- 版本号形如 `1.20.x`

### 插件

- Ren'Py Plugin（版本要和 JoiPlay 本体对应）
- RPG Maker Plugin

**安装顺序**：先装本体，再装插件。

### 注意

不同版本的 JoiPlay 对安卓版本有要求。太老的系统可能装不上。

## 三、准备游戏文件

### Ren'Py 游戏的标准结构

```
GameName/
├── game/
│   ├── script.rpy
│   ├── script.rpyc
│   └── *.rpa
├── renpy/
├── lib/
└── GameName.exe
```

**关键**：`game` 文件夹和 `renpy` 文件夹都要完整。

### 从 PC 版转换

PC 版 Ren'Py 游戏可以直接放进去，JoiPlay 会读取 `game` 目录。

**注意**：

- 不要只复制 `game` 文件夹，`renpy` 和 `lib` 也可能需要
- `.rpa` 资源包必须完整

## 四、导入游戏

1. 打开 JoiPlay
2. 点「+」→「添加游戏」
3. 选择游戏目录
4. 填写名称、版本（随意）
5. 选择引擎类型（Ren'Py / RPG Maker）
6. 保存

**关键点**：选对引擎。选错了启动会报错。

## 五、Ren'Py 游戏的特殊问题

### 1. 版本不匹配

**症状**：启动报 `SyntaxError` 或 `rpyc` 相关错误。

**原因**：游戏用 Ren'Py 7 开发，JoiPlay 的 Ren'Py 插件是 8.x，或者相反。

**解决**：

- 换 JoiPlay 插件版本
- 或者用游戏自带的 `lib` 目录（有些游戏可以）

### 2. 脚本编译问题

Ren'Py 会把 `.rpy` 编译成 `.rpyc`。如果只有 `.rpyc` 没有 `.rpy`，某些情况下会报错。

**解决**：找回 `.rpy` 源文件，或者用对应版本的插件。

### 3. 字体缺失

**症状**：中文显示成方块。

**解决**：

- 把字体文件放进游戏目录
- 或者修改游戏里的字体设置

### 4. 黑屏、闪退

**排查**：

- 游戏是否完整
- 插件版本
- 手机内存

## 六、RPG Maker 游戏的方法

### 支持的版本

- RPG Maker XP
- RPG Maker VX / VX Ace
- RPG Maker MV / MZ（需要 RTP 资源）

### 关键：RTP

RPG Maker 的游戏依赖 RTP（运行库资源包），手机上需要：

1. 下载对应版本的 RTP
2. 放在指定目录
3. JoiPlay 会读取

**没有 RTP 的症状**：游戏能启动但地图、音乐缺失。

### 汉化 RPG 游戏

很多 RPG Maker 游戏是汉化移植版，结构已经调整好，直接导入即可。

## 七、操作与界面

### 虚拟按键

JoiPlay 会显示屏幕虚拟按键：

- 方向键
- 确认 / 取消
- 菜单

**可以自定义布局**：设置 → 按键布局。

### 触摸操作

Ren'Py 游戏主要是点击推进，触屏很自然。

### 外接键鼠

蓝牙键鼠支持良好，复杂游戏建议用。

## 八、存档

### Ren'Py 存档位置

通常在游戏的 `save` 目录，或者 JoiPlay 的沙盒里。

**查找方法**：玩游戏存一次档，然后用文件管理器按修改时间找。

### RPG Maker 存档

通常在游戏目录的 `Save` 文件夹。

### 备份

把 `save` 文件夹复制走。和电脑版存档通常可以互通（Ren'Py 是 pickle 格式，注意版本）。

## 九、常见报错速查

| 报错 | 原因 | 解决 |
|---|---|---|
| `Exception: Could not find image` | 资源缺失 | 检查 `game` 目录完整性 |
| `rpyc` 编译错误 | 版本不匹配 | 换插件版本 |
| 黑屏 | 引擎不对 | 重选引擎类型 |
| 闪退 | 内存不足 | 关后台、降设置 |
| 字体方块 | 字体缺失 | 放字体文件 |
| 没有声音 | 音频格式 | 部分无解 |

## 十、性能

Ren'Py 游戏对手机要求不高，中端机就能流畅跑。

**可能卡的情况**：

- 大量粒子特效
- 高分辨率素材
- 视频播放

**优化**：

- 游戏设置里降画质
- 关掉背景动画

## 十一、完整流程

```
1. 确认游戏是 Ren'Py 或 RPG Maker
2. 装 JoiPlay 本体
3. 装对应插件（版本匹配）
4. 把游戏复制到手机纯英文路径
5. 打开 JoiPlay → 添加游戏
6. 选择引擎类型
7. 启动测试
8. 报版本错误 → 换插件版本
9. 报字体错误 → 放字体
10. 存档测试、备份
```

## 十二、JoiPlay vs 官方 Android 版

有些 Ren'Py 游戏官方就打包了 Android 版（`.apk`）。

**优先用官方版**：

- 兼容性最好
- 性能优化过
- 不用折腾

**没有官方版**才用 JoiPlay。

---

手机端模拟器四篇写完了。下一篇讲手机端的资源转换和乱码处理。
