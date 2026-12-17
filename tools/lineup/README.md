# Office99 天台夜班 · 重建与验证

[体验入口](../../docs/lineup/index.html)　·　[玩法](../../docs/lineup/README.md)　·　[声音来源](../../docs/lineup/SOUND.md)　·　[模型说明](ASSETS.md)

## 最小路径

浏览器直接打开 `docs/lineup/index.html` 即可。所有三维、图标、音频和定格图都随项目提供。页面只在用户点击资料时跳转到外站。四级训练和技能分镜共用关节与声音，技能训练的计时和命中判定独立于动画时长。桌面用 Chrome 进行验收，其他浏览器需支持 WebGL 2、DecompressionStream 和 Web Audio。缺少必要图形能力时可看定格图和文稿。

在项目根目录使用 Node.js 22。下面的检查无需安装渲染依赖，不操作服务器或存档。生成单页需要空的输出目录。

```sh
sh tools/lineup/build.sh check
mkdir -p .runtime
export D="$(mktemp -d "$PWD/.runtime/lineup-local.XXXXXXXX")"
export LINEUP_DEPS="$D/work" LINEUP_OUTPUT="$D/metrics" LINEUP_BROWSER="$D/browser" LINEUP_DELIVERY="$D/deliverables"
export CHROME_BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p "$LINEUP_DEPS" "$LINEUP_OUTPUT" "$LINEUP_BROWSER" "$LINEUP_DELIVERY"
node tools/lineup/standalone.mjs
```

- `Office99.html` 可单独复制。`#practice/printer` 直接练印章术师，`#heroes/barista/pair` 看游走对比，`#listening` 单听动作。使用 `#pace` 调漏兵和转场。
- 手机扫码用仓库中的 `docs/lineup/手机试玩.command`。Node 读取项目源码并在内存打包。终端选择可信私网，自动选闲置端口，随机路径只读提供一个页面。电脑用的扫码卡片只响应来自本机所选地址的请求。关闭终端或回车结束。没有常驻进程、定时任务或账号接口。`--check` 仅在 127.0.0.1 自查，二维码编码和解码使用项目已有的 macOS Core Image 脚本。
- 成片入口是交付目录中的 `index.html`，须与同目录的媒体一起使用。与仓库的 `docs/lineup/index.html` 名字相同，用途不同。本次成片页默认展示造型对照，支持 `#turn/lecturer`、`#pair/barista` 和 `#solo/courier` 等章节链接。

## 项目结构

| 文件 | 用途 |
| --- | --- |
| docs/lineup/heroes.js、decisions.js、matchups.js、sources.js | 十位角色、三个主动与一个被动、动作选择与参考依据。 |
| docs/lineup/tests.js、balance.js、pace.js | 单招条件、等级装备对照、分路和天台标准场推演。 |
| practice.js、inputs.mjs、duel.mjs | 固定 30 Hz 战斗，十关输入、边界与压力检查。训练使用四级无装备。 |
| stage.js、story.js、signature.js、paint.js、aura.js | 分镜、道具和特效。时间点可拖动。动画导出只保留表演者本身。 |
| rig.js、sparring.js、field.js、garden.js、deck.js | 角色与场地、陪练、战斗表现。陪练按关节整合为每人一次绘制，使用较小的网格。基础陪练属性有意统一。 |
| docs/lineup/training.js、room.js、listening.js、foley.js | 键鼠和多点触摸、导航、暂停、音频与画质档位。试听和训练共享按需解码的采样。 |
| blender.py、gridwork.py、portraits.py、costumes.py、pack.mjs | 两档体素网格、六套五官、十种体型、组装与网格导出。 |
| animate.js、viewer、sound | 关键帧导出、Godot 独立动作室、声音工程。 |
| portrait.js、studies.mjs、compare.mjs、fittings.mjs、court.mjs | 同机位转身、对照页、造型图册与影片、训练场俯视图。 |
| proportions.py、pose-check.mjs、resource-check.mjs | 两档形体、关节与握持、头顶资源指示检查。 |
| standalone.mjs、reel.mjs、spotlight.mjs、archive.py、review.mjs | 离线单页、两种剪辑、无损音频和模型包、可切音轨的成片入口。 |

## 从工程源文件重建

在上面创建的目录中准备锁定的依赖。使用 npm、Python 3.12、uv、FFmpeg（含 libx264 与 libmp3lame）、ffprobe、unzip、Chrome、Blender 和 Godot。浏览器程序由 CHROME_BIN 指定。Mac 默认 Blender 和 Godot 的执行文件在 /Applications 下，其他安装位置用 BLENDER、GODOT 指定。验收使用 Blender 5.2.1 和 Godot 4.7.2。

```sh
cp tools/lineup/package*.json "$LINEUP_DEPS/"
cp tools/lineup/browser/package*.json "$LINEUP_BROWSER/"
npm --prefix "$LINEUP_DEPS" ci
npm --prefix "$LINEUP_BROWSER" ci
uv venv --python 3.12 "$LINEUP_DEPS/venv"
uv pip install --python "$LINEUP_DEPS/venv/bin/python" -r tools/lineup/sound/requirements.txt
```

**只重建本次造型对照时，安装依赖之后直接跳到下节。** 以下步骤适用于从录音重新制作整套声音。生成模型、网页和声音会重写对应的生成物。对有改动的资源先比较和留存。只修改浏览器交互时不必重建角色。仅在需要重新制作配乐与音效时运行取样步骤，网络访问限定于来源清单内的录音和五个素材包。已在目录内且校验一致的样本可直接复用。音频包本身含成品、工程定义和录音清单。

```sh
sh tools/lineup/build.sh models
sh tools/lineup/build.sh stage
"$LINEUP_DEPS/venv/bin/python" -u tools/lineup/sound/get_samples.py
sh tools/lineup/build.sh sound
sh tools/lineup/build.sh posters
sh tools/lineup/build.sh html
sh tools/lineup/build.sh godot-check
sh tools/lineup/build.sh viewer
sh tools/lineup/build.sh archive
sh tools/lineup/build.sh films
node tools/lineup/verify-media.mjs
node tools/lineup/review.mjs
```

可选的 `LINEUP_PREVIOUS` 指向仅画面不同的上一次成片目录，`verify-media.mjs` 会额外比较两版编码后音轨。重配音乐时不要设置。文件名沿用英文与编号，来源列表在 `SOUND.md`。不要将临时工作目录、原始素材、账号或配置放进交付包。顾及音视频软件版本，跨设备重建以解码后的样本与几何验收为准。

## 从两个版本重建造型对照

在项目根目录运行，使用上面建好的独立空目录和依赖。`BASE` 指向上一版声音调整完成时保留的整套资料，其中应有 `SHA256SUMS`、`reference/current-src.tgz` 和 `deliverables`。本轮保留的 `reference/previous-src.tgz` 与该源码包相同。仅使用经过校验且可信的源码，比较页需要编译它。两版共用一条试听录音。旧声音工程和旧模型包提供音源、动作触发点和原始体素布局，重建本轮无需重新下载录音。

```sh
set -e
L=tools/lineup
BASE="$PWD/.runtime/craft-20261213"
export LINEUP_GEOMETRY="$LINEUP_DEPS/geometry" LINEUP_PREVIOUS="$BASE/deliverables"
export PYTHONDONTWRITEBYTECODE=1 NODE_PATH="$LINEUP_DEPS/node_modules"
PY="$LINEUP_DEPS/venv/bin/python"
(cd "$BASE" && shasum -a 256 -c SHA256SUMS)
mkdir -p "$LINEUP_DEPS/ref"
tar -xzf "$BASE/reference/current-src.tgz" -C "$LINEUP_DEPS/ref"
"$PY" -u "$L/fitting_input.py"
for step in models control stage posters html godot-check viewer; do
  sh "$L/build.sh" "$step"
done
"$PY" -u "$L/proportions.py"
node "$L/pose-check.mjs"
"$PY" -u "$L/archive.py" models
for tier in studio light; do
  "${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}" -b --factory-startup --disable-autoexec "$LINEUP_GEOMETRY/$tier/crew.blend" --python-exit-code 2 --python "$L/readback.py"
done
```

`fitting_input.py` 比对两代的训练、技能和声音文件。仅允许十段人物造型文案不同。`control` 单独导出一套与精细档共用全部 148 个非面部零件的模型，用 16 毫米格搭相同的六张脸。对照用的细格为 8 毫米，头发、帽子和服装继续使用 16 毫米。对照资源只进入比较页，不增大日常训练包。

```sh
CONTACT_ROOT="$LINEUP_DEPS/ref/docs/lineup" LINEUP_RUN=before node "$L/contact.mjs"
LINEUP_RUN=second-fx node "$L/contact.mjs"
CONTACT_ROOT="$LINEUP_DEPS/ref/docs/lineup" LINEUP_RUN=old-views node "$L/studies.mjs"
LINEUP_RUN=lens node "$L/studies.mjs"
OFFICE99_FACE_CONTROL=1 LINEUP_RUN=control node "$L/studies.mjs" --faces
node "$L/compare.mjs"
LINEUP_RUN=plates node "$L/fittings.mjs" --stills
LINEUP_RUN=portraits node "$L/fittings.mjs"
node "$L/court.mjs"
node "$L/resource-check.mjs"
sh "$L/build.sh" films
LINEUP_SAME_SCORE="$LINEUP_DEPS/baseline-vertical" node "$L/short.mjs"
```

交付时用原编码音轨封装三条技能片，随后解码检查每帧。竖片脚本先核对整条时间表，触发时刻不同就停止。造型对照短片每人 7 秒，前半看去道具身形，后半看五官或面罩角色的装备。另两条横版分别看个人动作与同路配合。竖屏版每人 3.5 秒，上旧下新。

```sh
for name in Office99 Office99-solo Office99-vertical; do
  tmp="$LINEUP_DEPS/$name-sameaudio.mp4"
  ffmpeg -v error -y -i "$LINEUP_DELIVERY/$name.mp4" -i "$LINEUP_PREVIOUS/$name.mp4" \
    -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart "$tmp"
  mv "$tmp" "$LINEUP_DELIVERY/$name.mp4"
done
node "$L/verify-media.mjs"
node "$L/verify-media.mjs" --fittings
node "$L/review.mjs"
node "$L/compare-check.mjs"
node "$L/review-check.mjs"
```

`Office99-compare.html` 可单独带走。用 `#shape/courier` 比较去道具身形，`#ink/guardian` 对比剪影，`#portrait/lecturer` 对照五官，`#bones/barista` 排除头发与装饰，`#grid/stapler` 单独对格距。拖动任意半边可转身，`#build/lecturer` 可拖动装配高度。`#film/barista` 看两代动作，`#field/printer` 对齐按住、松手和接触时刻。不支持三维时提供同机位静帧。

## 浏览器验收和测试边界

```sh
sh tools/lineup/build.sh check
sh tools/lineup/build.sh web-check
node tools/lineup/adapter.mjs
node tools/lineup/review-check.mjs
node tools/lineup/perf.mjs
"docs/lineup/手机试玩.command" --check
node tools/lineup/phone-check.mjs
```

浏览器测试使用专属进程，按顺序执行。`LINEUP_RUN` 可为每次单独执行命名，保留每次首错。需要在失败时保持页面的场合可设 `ART_PRESERVE=1`。先看日志和现场，确认进程号及其命令属于当前项后，给该测试进程发 SIGUSR2 让脚本自行收尾。未设置时脚本自动结束。成片与训练数据保存在 LINEUP_OUTPUT。结束后仅移除本次专用依赖、可重建中间件，保留验收记录和交付件。

- `browser.mjs` 核对分镜、配队与阅读页，`controls.mjs` 实际操作键盘和多指，`held-check.mjs` 检查按住、松开、指针取消、失焦和切后台，`audition.mjs` 逐一播放每个声音。这四个脚本默认测项目页，传 `--single` 测离线包。
- `fieldtest.mjs` 逐关比较高低两档的同输入结果，再检查两档、十人、四个操作、九个方向和五组视口与视距。只统计实际可释放的落点，目标缺失或判定无效单列。`adapter.mjs` 人为改变训练帧时间，用于检验自动降档时按住普攻和摇杆是否中断，不能据此估计设备速度。`phone-check.mjs` 复用这组操作，通过本机临时回环地址加载真实响应。
- `perf.mjs` 测浏览器实际绘制时刻的间隔。使用茶水搭子、三名队友和一名对手，打开移动反击、快速冷却、背景音乐和音效。每组约 7.3 秒，去除最初 640 毫秒，报告余下间隔分位数。首屏载入另计。设置页取最近一个约 1.9 秒窗口。浏览器绘制提交不代表显示面板实测。窄窗口仍用本机处理器。
- `baseline.mjs` 重放原服务器规则，会更新 `baseline.json`。默认检查只校验六个输入文件的摘要，原版没有变化时不重复运行约七分钟的 32 局。`node tools/lineup/kpl.mjs /path/to/battles.csv` 对照 `kpl.json` 中指定的 Git 数据对象，哈希不同会拒绝混用。赛季样本不能代替玩家排位数据。
- 仓库仍使用 `npm --prefix server test` 和 `node tools/test-local-deploy.mjs` 检查正式逻辑。此独立版本没有接管服务器判定、没有导入冻结发布包，也不需要启动 OrbStack。
