# 办公守夜 · 第一人称合作生存

守夜已集成到 0.24.0 大厅。这里介绍另附的 Mac 启动包。Apple 芯片的 Mac 解压启动包，双击「开始办公守夜.command」本机游玩，或在可信网络里打开「局域网组队.command」。一个组队大厅也能开单人冒险。首次使用创建独立试玩账号，在普通 HTTP 环境里请用试玩专用密码。操作和存档位置详见[试玩说明](../../tools/watch/play-guide.txt)。

## 并行试玩

构建时用 `WATCH_CHANNEL=playfeel node tools/watch/build.mjs` 可生成单独的 Mac 试玩包。默认端口为 18997，数据位于 `~/Library/Application Support/Office99-Playfeel`。此设置仅用于新包，标准包仍用自己的存档。若端口被占用，以启动窗口显示的地址为准。

游戏里切换单手和双手道具时，检查手的显隐、切换和恢复动作。短亮迹只在开火后出现。下方的专项验证覆盖了镜头移动时的表面稳定性和亮迹对比度。

## 怎样体验

- **单人冒险**　新建冒险后选择单人模式。准备期先看办公室和工具，白天穿过南门，沿花圃步道找物资。按提示持续交互，背包真正增加后才出现入包回执。撤回时看顶部的南门方向和距离。回到办公室关门，在菜单保存进度。
- **多人冒险**　房主新建多人冒险。队友用浏览器访问房主终端里的同一个地址，在房间列表加入并准备。深夜的地灯、攻击前动作和方位声可帮助识别危险。倒地后遵循原有救援和次日恢复规则。
- **自由试用**　可先跳过入职任务，在任务菜单到拆解、巡逻、水岸和展架。通过设置分别调节音乐和音效。回到大厅可选自动、精细、均衡或流畅，再进场生效。
- **停止**　先保存并回到大厅，再在启动窗口按回车或 Ctrl+C。试玩账号和进度存放在 `~/Library/Application Support/Office99-AfterHours`。两个入口共用该目录。只需运行一个，拷贝启动包不会带走个人数据。

## 制作和适配

| 范围 | 入口 | 关键约束 |
|---|---|---|
| 建模 | [体素装配](../../art/watch/build.py)、[地标](../../art/watch/paths.py)、[格点](../../tools/lineup/gridwork.py) | 沿用天台花园四位同事的分件排布。按部位放置、挖空和着色，合并相邻同材质面。受损态共用外接尺寸和挂点。 |
| 第一人称 | [装配与光照](../../client/watch/atelier.gd)、[守夜信息](../../client/watch/duty.gd) | 行走、奔跑、瞄准、翻找、救援按原有状态驱动。手套和同事护甲随生命值换件。手套的暖色受损光和青绿色修复光只落在手套上。五官与面罩保留。 |
| 场景 | [园区](../../client/watch/park.gd)、[道路](../../client/watch/routes.gd) | 同一组路径驱动路面和脚步材质。路灯、浮标、花圃和悬牌只参与显示，原有通路、涨潮和碰撞由原世界决定。 |
| 交互 | [动作提示](../../client/watch/attention.gd)、[入包确认](../../client/watch/receipt.gd)、[碎块](../../client/watch/burst.gd) | 伤害、工作和掉落仍由世界结算。反馈以受击点和实际背包为准。近景碎块最多 22 组，降载或远处 10 组，48 米以外跳过。 |
| 声音 | [作曲](../../tools/watch/score.py)、[拟音](../../tools/watch/foley.py)、[网页混音](../../tools/watch/mix.js) | 白天、返程、夜晚三个 32 小节循环和一个 8 小节压力层，以 100 BPM 对齐。相近预警合并，重要反馈轻压背景音。最多 24 个音效声部。退出关卡释放缓冲。 |
| 输入 | [共享世界](../../server/survival/world.mjs)、[边沿测试](../../server/survival/test/jump-edge.test.mjs) | 多包落在同一模拟步时保留一次短按跳跃，过期后清空。坡面脚步和练习传送修正只影响客户端。跳高、消耗、难度、存档结构和通信协议不变。 |

## 从源码构建

制作 Mac 压缩包需要官方独立的 Apple 芯片 Node.js 22，不能依赖 Homebrew 动态库。可设置 `WATCH_NODE` 指向官方包中 `bin/node` 的绝对路径，保留同目录上级的 LICENSE。打包时会检查签名、动态链接和实际启动。

制作环境为原生 arm64 Node.js 22、Blender 5.2.1、Godot 4.7.2。浏览器部分沿用项目随附的同版本 Godot 引擎。按 [Mac 交接](../MAC-HANDOFF.md) 准备依赖和 MOBA 数据。Mac 启动包使用当前已签名的 arm64 Node 和随附的 LICENSE。运行命令时位于仓库根目录。

```sh
npm --prefix server test
node tools/test-local-deploy.mjs
node tools/watch/build.mjs
```

脚本在新的 `.runtime/watch-数字` 目录中生成三个档位的 Blender 源文件及 GLB、分模式网页包和启动包。可用 `--web-only` 跳过 Mac 启动包。`WATCH_ROOT` 可以显式指定仓库下尚不存在的 `.runtime/watch-小写标识`。构建只将新模型放进隔离的 Godot 工程，不修改编辑器的 GLB、旧候选、`release/` 或正式数据。`art/watch/sound/` 已保存核验过的音库，普通构建无需重做音乐。

`tools/watch/finish.mjs` 在全部 PVE 入口开启 `--nightshift --watch`。网页的 Web Audio 混音绑定到浏览器 PVE 页，直接打开 Godot 编辑器不会加载网页混音。正式交付请把服务端和浏览器世界一起构建，勿只替换单个 PCK。Godot 重新导出的二进制场景字节可能变化，请以该次构建的 `candidate.json` 和 `SHA256SUMS` 为准。

## 复核

[验收脚本](../../tools/watch/portable-check.mjs) 从解压目录启动独立进程和临时存档，不连接正式服务。设置 `WATCH_ROOT` 为上述构建目录，`OFFICE99_SMOKE_BROWSER_DIR` 为安装了 Playwright 的目录，`OFFICE99_SMOKE_CHROMIUM` 为 Chrome 可执行文件。每次运行请使用新的测试标签。以下命令以 macOS 为例。工作目录会保存临时进度和录制帧，复核结束后确认测试进程均已释放，再清理本次测试的工作目录。

```sh
mkdir -p "$WATCH_ROOT/work/pack"
ditto -x -k "$WATCH_ROOT/deliverables/Office99-守夜-Mac-arm64.zip" "$WATCH_ROOT/work/pack"
game="$WATCH_ROOT/work/pack/Office99-守夜"
node tools/watch/portable-check.mjs "$game" route tools/watch/play.mjs --adventure --gather --movie
node tools/watch/portable-check.mjs "$game" show tools/watch/play.mjs --movie
node tools/watch/portable-check.mjs "$game" practice tools/watch/play.mjs --feet --arrival
node tools/watch/portable-check.mjs "$game" garden tools/watch/check-garden.mjs
node tools/watch/portable-check.mjs "$game" roster tools/watch/check-roster.mjs --night
node tools/watch/portable-check.mjs "$game" pointer tools/nightshift/check-pointer.mjs
node tools/watch/portable-check.mjs "$game" lane tools/nightshift/check-lane.mjs
node tools/watch/portable-check.mjs "$game" duo tools/watch/check-duo.mjs
node tools/watch/portable-check.mjs "$game" relay tools/watch/check-duo.mjs --relay
node tools/watch/portable-check.mjs "$game" network tools/nightshift/check-coop.mjs --insecure-context
node tools/watch/portable-check.mjs "$game" impact tools/nightshift/check-coop.mjs --friendly-hit
node tools/watch/portable-check.mjs "$game" legacy tools/watch/play.mjs --adventure --from-release
node tools/watch/portable-check.mjs "$game" wave tools/nightshift/check-coop.mjs --profile-wave
node tools/watch/report-probe.mjs wave
node tools/watch/portable-check.mjs "$game" mobile tools/nightshift/check-touch.mjs --insecure-context
node tools/watch/portable-check.mjs "$game" twilight tools/nightshift/check-coop.mjs --first-night --watch-mix --watch-movie
node tools/watch/portable-check.mjs "$game" defend tools/nightshift/check-coop.mjs --first-night --watch-mix --watch-movie --watch-stand
```

`impact` 在临时空存档开双人房。房主用队伍菜单打开队友伤害，五次点射后逐次检查弹药、弹迹、对方扣血和受击音效次数。人物倒地后，走近按住 E 扶起，确认武器重新出现、瞄准角不变、旧命中不重播。保留两侧画面及 `impact.json`。这个用例单独运行。跨夜观察保持默认队伍设置。

跨版本测试 `legacy` 要求 `OFFICE99_PREVIOUS_RELEASE` 指向仓库内 `.runtime` 下上一次部署时私下备份的 release 目录，且 ws 版本相同。在隔离目录核验清单。先在临时目录从该包新建冒险、关南门、退出，等原服务停止后再用新启动包选「继续」。核对同一世界、门状态与结算后的背包、装备、天数和余额。只会读写本测试的临时账号。

`wave` 专门复现首批纸片带来的卡顿。它在两个测试网页里把准备、白天和返程分别缩短到 12、14、15 秒，采集未缩短的夜袭前 22 秒。查看 `evidence/wave/summary.json` 中的帧间隔、着色器编译、程序链接与长任务。相同测试须使用不同的标签，以便保留前后样本。正常对局和下方的跨夜实录都用原始时钟。

`route` 只在测试副本中读取当天自动保存的物资坐标，移动和交互使用浏览器按键。`twilight` 观察夜袭，`defend` 加入两名同事的定时按键演示。每个跨夜测试按正常对局时间持续约 11 分钟。`evidence/标签` 保留阶段、截图和音画记录。`logs/servers.jsonl` 记录进程与端口。发生界面异常时脚本先留现场，检查后只向日志中的对应浏览器测试进程发送 SIGUSR2 结束复核。

无损音轨、MIDI、模型和方块清单单独存档。`tools/watch/record.py` 按浏览器真实时间戳和音频时钟拼接操作实录。`tools/watch/reel.gd` 和 `cut.py` 另行制作场景短片。没有把编排画面或后配声音混入浏览器操作实录。

### 成品校验

使用 Python 3.11 或更高版本和项目的 Node.js 环境执行 `python3 tools/watch/verify-package.py`，并沿用上面设置的 `WATCH_ROOT`。并行试玩包复核时同样设置 `WATCH_CHANNEL=playfeel`，若构建时指定了 `WATCH_PACKAGE`，也使用相同的包名。验证程序读取成品包的校验清单，检查启动权限、共享世界代码、导出后的玩法配置与冻结包是否一致。若包含美术和原声归档，还会将 GLB 和每个 WAV 与实际使用的模型和声音库核对。仅用于本轮保留原始玩法配置的构建。

### 视角与表面专项验证

使用安装好 Godot 的 Mac，设置 `GODOT` 为 Godot 程序的绝对路径。在仓库根目录执行下列命令。每次用独立副本，并确认守夜队员、服装与当前展示厅一致。图形测试需要能创建窗口的环境。

```bash
set -eu
mkdir -p .runtime
study="$(mktemp -d "$PWD/.runtime/watch-view-XXXXXXXX")"
mkdir -p "$study/project"
rsync -a --exclude .godot/ client/ "$study/project/"
"$GODOT" --headless --path "$study/project" --import
node tools/watch/check-surfaces.mjs assets "$study/project" "$study/assets.json"
for sample in study-depth test-stability test-trails study-poses; do
  OFFICE99_STUDY="$study/$sample" "$GODOT" --audio-driver Dummy --windowed \
    --resolution 240x150 --path "$study/project" --script "$PWD/tools/watch/$sample.gd" -- --nightshift --watch
done
node tools/watch/check-surfaces.mjs instances "$study/study-depth" "$study/instances.json"
```

将 `--watch` 换成 `--moba`，重新运行 `study-depth` 并将输出写到新目录，可核查 MOBA 场景。静态检查定位同一网格中的同向共面重叠，场景检查同时检查实例的实际变换。将报告中的候选位置与运动帧一起判断。运动检查固定灯光和动作，对照平移前后各颜色通道，亮迹检查在同一帧切换亮迹显隐并比较像素。两项检查分别写入 `motion.json` 和 `readability.json`。保留报告与需要对照的画面，再清理本次副本。
