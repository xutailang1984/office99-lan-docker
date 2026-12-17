# Office99 模型制作入口

先在仓库根目录确认 `node tools/nightshift/check-art.mjs release/web` 通过。可编辑源、导出的模型和客户端由一套构建脚本连接。

| 需要修改的内容 | 制作输入 | 游戏使用的文件 |
| --- | --- | --- |
| 争霸英雄与守夜同事 | [体素设计](../../tools/lineup/gridwork.py)、[角色输入](../campus/hero-inputs.zip)、[尺寸档位](../nightshift/profiles.json) | [角色导出](../nightshift/roster.py)、[关节绑定](../../client/moba/hero_bind.gd) |
| 守夜枪械和工作站 | [枪械](../watch/fieldkit.py)、[据点](../watch/build.py) | [守夜模型](../../client/watch/watch.glb) |
| 钓具和随身物资 | [道具](../nightshift/kit.py) | [道具模型](../../client/nightshift/assets/kit.glb)、[背包图集](../../client/survival/icons/inventory.png) |
| 敌人和场景 | [首领](../nightshift/machines.py)、[普通敌人](../nightshift/field.py)、[地形](../nightshift/district.py) | [Godot 模型](../../client/nightshift/assets/) |

## 更新顺序

1. 编辑设计后，先重建精细档的模型、Blender 文件与几何记录。用 [关节导出器](../../tools/lineup/godot-cast.mjs) 核对两套渲染器的姿势原点。首次使用执行 `npm --prefix tools/lineup ci --ignore-scripts`，再执行 `node tools/lineup/godot-cast.mjs`。要更新关节文件时加 `--write`。
2. 根据改动重建[花园](../../tools/campus/README.md)、[战术室](../../tools/lineup/README.md)及其头像。背包图集通过 [inventory.gd](../../tools/watch/inventory.gd) 拍摄。大厅封面使用 [reel.gd](../../tools/watch/reel.gd) 的 `--portraits` 导出结果 `doorbell.webp`。
3. 执行[完整三档构建](../../docs/watch/README.md)，再[验收和冻结](../../docs/MAC-HANDOFF.md#美术资源入口)。角色、持物、图标和拍摄素材需要一起复核。
