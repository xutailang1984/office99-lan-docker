# 办公室的 99 夜 · Office99

**v0.24.0** 的大厅同时提供办公守夜、天台花园和办公室争霸。游戏主机只需部署一次，其他玩家从同一可信局域网用浏览器加入。建议使用开启硬件加速、支持 WebGL 2 的 Chrome。

| 想玩什么 | 从哪里进入 | 参与方式 |
| --- | --- | --- |
| 办公守夜 · PVE 0.24.0 | 登录 → 新建冒险 → 单人或多人 | 第一人称搜集、撤回据点和夜间合作防守，支持继续冒险 |
| 天台花园 | 首页点「练习花园」或「5V5 人机」 | 免登录。练习可自由试招，人机局由一名玩家与九名电脑英雄组成 |
| 办公室争霸 · MOBA 0.10.0 | 登录 → 进入对战 → 创建或加入房间 | 真人联机，空位由机器人补齐。保留独立联机地图、视野和装备 |
| 角色展示厅 | 大厅右上角，无需登录 | 看三拍普攻、Q / E / R 和连招。守夜队员、英雄和首领的受击动作都支持半速 |

**查看受击**　展示厅选择「守夜队员 → 受击与恢复」，可以转到侧面或打开特写。队员受力时屈膝、转肩，双脚保持原来的落点。生命值下降时护具和外壳会掉块，治疗时分层拼回。想亲手试，可以进练习花园的「技能说明 → 受击近景」，逐次重击和治疗。

三个对战入口共用十位英雄的一个被动和三个主动技能。初次尝试可先看[2 分 57 秒实机演示](https://github.com/xutailang1984/office99-lan-docker/releases/latest/download/Office99-combat.mp4)，再按[五路对照与出招时间表](docs/MOBA-COMBAT.md)在练习花园试招。

**办公室争霸**　登录后创建房间即可让电脑补位。双方从自己画面的左下向右上推进。电脑上鼠标靠边推屏，移回中间停止。滚轮缩放，中键拖动镜头。按住空格看自己，按 Y 切换跟随。触屏默认跟随英雄。试用印章术师 Q 瞄准敌人即将经过的空地，只有飞行时碰到敌人才会命中。

**对位练习**　在花园打开「技能说明」→「对位练习」，选同事、对手、等级和装备。试试相距 7 格时横移躲过投影讲师的放映，再把距离换成 2.5 格。按 T 可重试。五人局里可查看当前数值。

[录像观察与 40 段实机时间表](docs/MOBA-REVIEW.md) · [属性、逐级技能和对位结果](docs/MOBA-NUMBERS.md) · 解压后用浏览器打开 [docs/lineup/index.html](docs/lineup/index.html) 查看同一组对位的不同条件。

## 选一个入口

获取与此页版本一致的游戏，请[下载主分支](https://github.com/xutailang1984/office99-lan-docker/archive/refs/heads/main.zip)并使用其中的 `release/`。独立启动包和离线附件按发布页标注的版本提供。

- **Apple 芯片 Mac**　下载 [Mac 启动包](https://github.com/xutailang1984/office99-lan-docker/releases/latest)，解压后双击「开始办公守夜.command」。组队时由一人打开「局域网组队.command」。
- **Windows、Mac 或 Linux**　下载[通用部署包](https://github.com/xutailang1984/office99-lan-docker/releases/latest)，按下方步骤启动。
- **只看角色**　下载[离线展示厅](https://github.com/xutailang1984/office99-lan-docker/releases/latest/download/Office99-studio.html)，用浏览器打开。可切换十位争霸英雄、四名守夜队员和七种首领造型。
- **练习与人机**　下载[单文件花园](https://github.com/xutailang1984/office99-lan-docker/releases/latest/download/Office99-campus.html)，可离线游玩。联机对战请使用完整大厅。
- **源码与编辑工具**　[下载仓库](https://github.com/xutailang1984/office99-lan-docker/archive/refs/heads/main.zip)，内含可直接部署的 `release/` 和美术源文件。

[下载页和 SHA-256](https://github.com/xutailang1984/office99-lan-docker/releases/latest) · [怎么在新电脑启动](START.md) · [更新内容](RELEASE_NOTES.md)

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

[部署交接](AI_DEPLOY.md) · [Mac 开发指南](docs/MAC-HANDOFF.md) · [守夜](docs/watch/README.md) · [花园](docs/campus/README.md) · [规则与画面验收](docs/TESTING-AND-ACCEPTANCE.md) · [本版验收记录](docs/ACCEPTANCE-0.24.0.md) · [素材授权](NOTICE.md)

代码与可编辑资源在 `client/`、`server/`、`art/`、`tools/`。服务器和网页的冻结副本在 `release/`，其中包含共享世界规则。开发候选使用单独的端口和存档目录。
