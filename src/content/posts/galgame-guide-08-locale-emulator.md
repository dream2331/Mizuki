---
title: "转区工具 Locale Emulator 完全教程"
published: 2026-12-12
description: "日文游戏乱码的根本原因是编码不匹配，Locale Emulator 是最好用的解决方案。从下载安装到右键启动、快捷方式、常见报错，全部讲透。"
tags: ["galgame", "转区", "Locale Emulator", "工具"]
category: "Galgame 教程"
image: "/assets/desktop-banner/banner-4.webp"
draft: false
---

如果你只学一个工具，学这个。日文 Galgame 在中文 Windows 上跑，90% 的问题都跟「编码」有关，而 Locale Emulator（下面简称 LE）就是解决这个问题的。

## 一、为什么需要转区

### 现象

- 游戏里的文字全是乱码：`偍傝偑偲偆`
- 选项框显示成方块
- 安装程序看不懂
- 存档路径是乱码文件夹名

### 原因

Windows 有两种字符串编码：

- **Unicode**：现代程序用，全球通用
- **ANSI 代码页**：老程序用，跟系统区域设置绑定

中国 Windows 的 ANSI 代码页是 **GBK（936）**，日本 Windows 是 **Shift-JIS（932）**。

日本游戏是用 Shift-JIS 编码开发的，在 GBK 系统上运行，字节按 GBK 解释就全乱了。

### 错误的解决方式

**改系统区域设置**：控制面板 → 区域 → 管理 → 更改系统区域设置 → 改成日语。

- 有效，但要重启
- 影响所有其他程序（中文软件可能出乱码）
- 玩完要改回来，很麻烦

### 正确的方式：LE

LE 的原理是**只给这一个程序**模拟日文环境，不改系统。游戏运行时以为自己跑在日文 Windows 上，其他程序不受影响。

## 二、下载与安装

### 官方来源

GitHub 搜索 `Locale Emulator`（作者 xupefei），或者直接访问项目页：

https://github.com/xupefei/Locale-Emulator

**认准这个地址**。网上有大量「Locale Emulator 中文版」「绿色版」是二次打包的，可能夹带东西。

### 下载哪个

- 发布页的 `Locale.Emulator.2.5.0.1.zip`（版本号可能更新）
- **不要下载源码包**

### 安装步骤

1. 解压到一个固定位置，比如 `D:\Tools\LocaleEmulator\`

   ⚠️ 不要放临时目录，卸载/清理时容易误删

2. 双击 `LEInstaller.exe`

3. 点 `Install for current user`（当前用户安装）

   如果你想让所有用户都能用，选 `Install for all users`（需要管理员）

4. 安装完，文件会复制到 `%LOCALAPPDATA%\LocaleEmulator\`

5. 原解压目录可以保留，也可以删

### 验证安装成功

随便找个 exe（比如记事本），右键 → 看菜单里有没有：

```
Locale Emulator
├── Run in Japanese
├── Run in Japanese (Admin)
├── ...
```

有就成功了。

## 三、日常使用：三种方式

### 方式一：右键菜单（最常用）

右键要运行的程序（setup.exe、Game.exe）→ `Locale Emulator` → `Run in Japanese`

### 方式二：Run in Japanese (Admin)

有些程序需要管理员权限（安装程序、改注册表的）。用这个。

### 方式三：LEProc 拖拽

1. 运行 `LEProc.exe`（在 LE 安装目录里）
2. 把 exe 拖进窗口
3. 点「Run」

**适合**：右键菜单被安全软件拦了，或者程序找不到的情况。

## 四、创建带 LE 的快捷方式（强烈推荐）

每次右键太麻烦。给常用游戏建一个直接双击就转区的快捷方式：

### 方法一：用 LE 自带功能

1. 右键 `Game.exe` → Locale Emulator → `Create shortcut with LE`
2. 桌面会生成一个快捷方式
3. 重命名成游戏名

### 方法二：手动改命令行

在桌面新建快捷方式，目标填：

```
"C:\Users\你的用户名\AppData\Local\LocaleEmulator\LEProc.exe" -runas "D:\Games\GameName\Game.exe"
```

**注意**：
- 路径按你实际的 LE 安装位置调整
- 箭头前是 LEProc 路径，后面是游戏路径
- 两边都要引号

### 方法三：用 LE 的配置

右键程序 → Locale Emulator → `Run with Japanese language profile`，然后在 LE 界面里勾选「创建快捷方式」。

## 五、配置文件

LE 的右键菜单可以自定义。配置文件位置：

```
LE 安装目录\LEConfig.xml
```

**常用配置**：

- `<Entry>` 里的 `Locale`：可以改成其他语言（Chinese Simplified、Chinese Traditional、Korean）
- `TimeZone`：按需
- `Redirect` 相关设置：一般不用改

**不建议乱改**，默认的日语配置就够用。

## 六、常见问题

### Q1：右键菜单没有 Locale Emulator

**原因**：
- 安装失败
- 被杀软拦截了注册表操作
- 系统是精简版，缺组件

**解决**：
1. 重新运行 `LEInstaller.exe` → `Uninstall` → 再 `Install`
2. 关闭杀软后再装一次
3. 用 LEProc 拖拽方式，绕过右键菜单

### Q2：杀毒软件报毒

**很常见**。LE 需要修改注册表、注入进程，行为特征像恶意软件。

**处理**：
- 从官方 GitHub 下载的可以信任
- 把 LE 目录加入白名单
- 如果从国内软件站下载的，先传 VirusTotal 查一下

### Q3：运行后游戏还是乱码

检查几点：

1. 是不是真的用 LE 启动了（看任务管理器里有没有 LEProc）
2. 游戏本身是中文的？那不需要 LE，直接运行可能会乱码，改用「Run in Chinese (Simplified)」
3. 有些游戏的字体文件缺失，LE 解决不了。看第 9 篇的字体问题
4. 部分用 Unity 引擎的游戏不吃 LE，需要在游戏设置里改

### Q4：Win11 上右键菜单变样了

Win11 的右键菜单是折叠的，需要点「显示更多选项」才能看到老式菜单。

**或者**：用 Shift + 右键，直接出完整菜单。

**恢复经典右键菜单**（可选）：命令行执行

```cmd
reg add "HKCU\Software\Classes\CLSID\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\InprocServer32" /f /ve
```

然后重启资源管理器。

### Q5：游戏能运行但文字还是日文

那不是乱码，是没打汉化补丁。第 9 篇。

### Q6：LE 启动后游戏闪退

有些游戏对注入敏感。试试：

- 用 `Run in Japanese (Admin)`
- 关闭杀软后运行
- 或者换用「Ntleas」这个替代工具

## 七、替代工具

LE 用不了的话，有几个备选：

| 工具 | 特点 |
|---|---|
| **Ntleas** | 功能类似 LE，部分场景兼容性更好 |
| **AppLocale**（微软官方） | 老工具，Win10 以上兼容差 |
| **ntlea** | 命令行工具，需要一定基础 |
| **改系统区域** | 最彻底，但影响全局 |

新手优先解决 LE 的问题，实在不行再换。

## 八、一个完整的操作示例

目标：玩一个日文原版游戏，装在 `D:\Games\GameName\`

```
1. 装好 LE（LEInstaller.exe → Install for current user）
2. 验证：随便右键一个 exe 能看到 Locale Emulator 菜单
3. 右键 D:\Games\GameName\Game.exe
4. Locale Emulator → Run in Japanese
5. 游戏启动，检查文字是否正常
6. 如果正常：右键 Game.exe → Locale Emulator → Create shortcut with LE
7. 桌面出现快捷方式，重命名为「游戏名」
8. 以后双击这个快捷方式就能玩
```

## 九、要不要给汉化版用 LE？

**分情况**：

- 汉化补丁**只替换了文本**，游戏引擎还是日文的 → 需要 LE
- 汉化版**已经处理过编码**（大部分整合版）→ 不需要，直接运行

**判断方法**：先直接运行，如果乱码再用 LE。如果 LE 之后反而乱码，说明汉化版已经做过处理，去掉 LE。

---

LE 讲完了。下一篇讲汉化补丁，这两个是配套的。
