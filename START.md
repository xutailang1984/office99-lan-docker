# Office99 新电脑启动指南

先完整解压压缩包。在包含 `deploy.sh`、`deploy.ps1` 和 `release` 的目录中打开终端。通用包与仓库都使用 Node.js 22。请保留整个目录。

## 我只想在自己的电脑玩

```sh
node release/tools/verify-docker-release.mjs release
npm --prefix server ci --omit=optional --ignore-scripts
node tools/run-local.mjs
```

首次安装依赖需要网络。出现 `ready` 后，在网页打开 [本机大厅](http://127.0.0.1:8080/)。回大厅后按 Ctrl+C 停止服务。以后可以只运行最后一行。手工启动局域网游戏时，最后一行换成 `node tools/run-local.mjs --lan --port 8199`。

## 我想让局域网里的同事一起玩

在主机安装 Docker 与 Compose v2，选择 Linux 容器，Mac 可使用 OrbStack。确认 `docker info` 和 `docker compose version` 正常。确保端口空闲、同名项目没有在使用别的存档。首次构建需要访问 Docker 和 npm 镜像源。

| 平台 | 启动命令 |
| --- | --- |
| macOS 或 Linux | `bash ./deploy.sh --port 8199` |
| Windows PowerShell | `.\deploy.ps1 -Port 8199` |

主机打开 [局域网服务本机入口](http://127.0.0.1:8199/)。把主机的局域网 IPv4 地址告诉同事，在各自浏览器地址栏输入 `http://主机的局域网IP:8199/`，替换中文部分。若改端口，两端都用新端口。仅在可信网络内使用，允许家庭或办公网络入站即可。多人一起进同一台主机，使用各自的游戏账号。避免多个服务写同一目录。

- 登录前可直接进入练习花园或 5V5 人机。设置和地图面板可以返回大厅。人机版单人游玩。
- 守夜首次点击「创建账号」，建议使用专用密码。跳过引导后可以自由试用。新建冒险时选择单人或多人，其他同事在同一个大厅加入并准备。
- 与同事对战时登录后进入「办公室争霸」，选队、英雄、准备和开局。空位由电脑补齐。电脑上鼠标靠边推屏，移回中间停止。滚轮缩放，中键拖动，按住空格回看自己，Y 切换英雄跟随。点击战场锁定鼠标，Esc 释放。
- 若画面较慢，开启浏览器硬件加速，优先使用自动或流畅画质。花园有独立的画质设置。手机建议横屏使用。

## 停止与升级

1. 保存并回到大厅，查看 `/health` 与 `/moba/status` 的在线人数和房间。确认空服后，Node 窗口按 Ctrl+C，Docker 使用本项目实际的 Compose 项目名执行 `docker compose -f release/compose.yaml stop`。
2. 备份主机原来的完整数据目录。默认是项目根目录下的 `data/`，不在 `release/` 下。其他机器从 GitHub 新下载的压缩包不会带走任何人的账号、密码和进度。
3. 重新部署时指定原目录的绝对路径。Mac 和 Linux 给部署命令加 `--data-dir "/原路径/data"`，Windows 给 PowerShell 命令加 `-DataDir "D:\实际路径\data"`。Node 启动命令也接受 `--data-dir`。保留旧目录与备份到新服验收结束。
4. Mac 独立启动包的存档单独保存在 `~/Library/Application Support/Office99-AfterHours`。同一用户继续使用启动包时保留该目录。它和通用部署包的数据目录相互独立。

更多细节见 [容器部署说明](release/docs/DOCKER-DEPLOYMENT.md) 和 [本版验收记录](docs/ACCEPTANCE-0.23.1.md)。
