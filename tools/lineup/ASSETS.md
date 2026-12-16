# Office99 · 十人动作室

先解压到普通目录。要看动作，请在 Godot 的项目管理器里导入 Godot/project.godot，运行主场景。工程在 Godot 4.7.2、macOS、兼容渲染下验证。播放时直接读取本包内 GLB、声音与动作标记，无需服务器、联网、WAV 插件或 Blender 导入器。请保留 Godot 目录下所有文件的相对位置。

- 左侧按五路选人。顶端依次切换精细或省电、连招成功或对手破解、跟随角色或固定全景。显示当前选项，点击即切换。
- 鼠标按住场景旋转，滚轮缩放，复位恢复镜头。底部拖进度或点前后帧会暂停。可半速，点音效打开声音。空格暂停，方向键逐帧，R 恢复镜头。切换体素或成败都保留所处时刻。
- 想看细节可以把投影讲师停在第 9 帧，转动镜头看镜头支架和背后卷盘。外勤影客切固定全景，观察冲出和折返。档案铁卫的两侧柜门在大招时合起。这里供看单人关节及表演，带对手、技能特效和判定的内容见配套浏览器战术室。
- 这是一份可编辑的 Godot 源工程。若另行导出，需要为原始 GLB、WAV、JSON 设置保留原文件，或者改用导入资源。未制作独立程序包。

## 素材

| 路径 | 内容 |
| --- | --- |
| Blender/studio、Blender/light | 使用 Blender 5.2.1 制作的两份体素工作台。每份 crew.blend 按同事分组，共 154 个独立部件。默认显示顶点色，所附 crew.json 保存每个分件的坐标、格宽和单元数，studs.json 列出实际铺放与挖空的方块顺序。 |
| Godot/studio、Godot/light | 已按关节组装的 20 个 GLB，可逐人导入 Blender 或其他兼容工具。每个 GLB 自带 Combo 和 Counter 两条刚性关节动画。每条 5.6 秒，30 Hz，帧编号 0 至 168，含两端。 |
| Godot/voice、Godot/markers.json | 64 个 48 kHz、16 位立体声试听文件，与两种结局各自的触发时间、强度和速度。单人动作室默认静音。高精度母带及分轨另在音频工程包。 |
| Godot/voxel.gdshader | 利用顶点色和 UV.x 的材质标识分离纸面、金属、发光面，格子的起伏来自实际几何。与浏览器渲染器的色调略有不同。 |
| source | 从空格搭建角色的建模与装配脚本、三维动画和导出工具。按包内的建模重建说明运行。不包含正式客户端、游戏数据库或账号。 |
| evidence | 每人的部件清单、网格预算和两档动作对应关系，供回归核对。 |
| SOUND.md | 声音素材作者、许可、创作和混音方式。 |

身体、头发与道具在精细档用 16 毫米的方块，在省电档用 32 毫米。六位露脸同事的五官另做 Face 部件，格宽分别为 8 和 16 毫米，与 Head 共用转轴。四位遮面的同事保留原头部。十人两档按部件相加共有 5,548,118 和 696,347 个着色格，合并外露平面后分别为 217,190 和 103,016 个三角形。studs.json 以关节为原点，Y 轴向上，负 Z 向前。每条记录由起点、终点、色号组成，三个轴均含起点、不含终点。色号 0 挖空，后写的覆盖之前的。每格边长为 32 毫米除以 scale。两档切换替换网格，锚点和动作保持一致。角色名与职业身份沿用 Office99，角色参考游戏的角色资产、模型、声音均未引入。

## 重建模型和动作

单独解开本包，进入 source 目录。先准备 Node.js 22、npm 和 Blender。在终端中执行下列命令，可在新目录重建两档 GLB。三维库的 MIT 许可在 source/docs/lineup/assets 中。Blender 生成的临时 crew.glb 是内部关节空间的几何输入，逐人导入时请用 actors 目录中的最终文件。

```sh
export LINEUP_DEPS="$PWD/.runtime/models/work"
mkdir -p "$LINEUP_DEPS"
cp tools/lineup/package*.json "$LINEUP_DEPS/"
npm --prefix "$LINEUP_DEPS" ci
sh tools/lineup/build.sh models
sh tools/lineup/build.sh godot-check
```

最后一行需要安装 Godot。若要单独复核包内的实心结构，可以在 source 目录用 Blender 读回两份原文件。脚本根据每个分件的搭建记录恢复占用格和外露面，再将它们与工作台上的几何逐面核对。

```sh
BLENDER="${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}"
for tier in studio light; do
  "$BLENDER" --background --factory-startup --disable-autoexec "../Blender/$tier/crew.blend" --python-exit-code 2 --python tools/lineup/readback.py
done
```

在 tools/lineup 目录中，blender.py 装配角色，costumes.py 定义肩腰、服装与站姿，portraits.py 定义六人的头发和面部起伏，方块填充、面合并与网格校验在 gridwork.py 和 pack.mjs，关节映射在 rig.js，镜头时间在 story.js，动作导出在 animate.js。生成文件在 .runtime/models/work/geometry 下。
