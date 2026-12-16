# 办公室的 99 夜 · Office99

**v0.19.0** 的大厅同时提供办公守夜、天台花园和办公室争霸。游戏主机只需部署一次，其他玩家从同一可信局域网用浏览器加入。建议使用开启硬件加速、支持 WebGL 2 的 Chrome。

| 想玩什么 | 从哪里进入 | 参与方式 |
| --- | --- | --- |
| 办公守夜 · PVE 0.19.0 | 登录 → 新建冒险 → 单人或多人 | 第一人称搜集、撤回据点和夜间合作防守，支持继续冒险 |
| 天台花园 | 首页点「练习花园」或「5V5 人机」 | 免登录。练习可自由试招，人机局由一名玩家与九名电脑英雄组成 |
| 办公室争霸 · MOBA 0.5.0 | 登录 → 进入对战 → 创建或加入房间 | 真人联机，空位由机器人补齐。沿用独立的联机地图和规则 |

## 选一个入口

- **体验最新开发版** 可[下载主分支 ZIP](https://github.com/xutailang1984/office99-lan-docker/archive/refs/heads/main.zip)，解压后按下方步骤运行。包含[最新改动](RELEASE_NOTES.md)和对应的部署文件。下方标注 v0.19.0 的下载包保留该标签发布时的内容。
- **Apple 芯片的 Mac** 可下载 [Mac 启动包](https://github.com/xutailang1984/office99-lan-docker/releases/download/v0.19.0/office99-v0.19.0-mac-arm64.zip)。解压后双击「开始办公守夜.command」打开本机大厅，或双击「局域网组队.command」并分享窗口里的地址。内置 Node.js，保留整个目录。进度保存在 `~/Library/Application Support/Office99-AfterHours`。
- **Windows、Mac 或 Linux** 可用 [通用部署包](https://github.com/xutailang1984/office99-lan-docker/releases/download/v0.19.0/office99-v0.19.0.zip) 或完整仓库。下方两种方式任选其一。预导出资源随包提供，无需安装 Blender 和 Godot。
- **只试玩花园** 可下载 [单文件花园](https://github.com/xutailang1984/office99-lan-docker/releases/download/v0.19.0/Office99-campus.html)，或打开源码仓库中的 `docs/campus/index.html`。这个独立页面也能开 5V5 人机。

[下载页与 SHA-256 校验值](https://github.com/xutailang1984/office99-lan-docker/releases/tag/v0.19.0) · [如何在新电脑启动](START.md)

## 本机运行

安装 Node.js 22，解压后在包含 `deploy.sh` 的目录执行。首次安装依赖需要联网。

```sh
npm --prefix server ci --omit=optional --ignore-scripts
node tools/run-local.mjs
```

打开 [本机大厅](http://127.0.0.1:8080/)。若要让同事加入，先结束本机服务，改用 `node tools/run-local.mjs --lan --port 8199`。其他人访问部署电脑的局域网 IP 和同一端口。

## 局域网部署

先启动 OrbStack、Docker Desktop 或 Linux Docker Engine，安装 Compose v2 和 Node.js 22。Mac 与 Linux 执行 `bash ./deploy.sh --port 8199`，Windows PowerShell 执行 `.\deploy.ps1 -Port 8199`。镜像内文件通过校验后才会启动。浏览器打开 [本机 8199 大厅](http://127.0.0.1:8199/)，主机有端口冲突时换用空闲端口。

通用包和仓库默认将数据保存在根目录的 `data/`，与 Mac 启动包、独立开发预览分开。新电脑第一次部署是空服。升级前先等玩家退出、停止旧服务并备份完整存档目录，确认新服务使用正确的数据路径。同一份存档只由一个服务写入。请为游戏单独设密码，仅在可信局域网使用 HTTP。

## 继续开发

[部署交接](AI_DEPLOY.md) · [Mac 开发指南](docs/MAC-HANDOFF.md) · [守夜](docs/watch/README.md) · [花园](docs/campus/README.md) · [规则与画面验收](docs/TESTING-AND-ACCEPTANCE.md) · [本版验收记录](docs/ACCEPTANCE-0.19.0.md) · [素材授权](NOTICE.md)

代码与可编辑资源在 `client/`、`server/`、`art/`、`tools/`。服务器和网页的冻结副本在 `release/`，其中包含共享世界规则。开发候选使用单独的端口和存档目录。
