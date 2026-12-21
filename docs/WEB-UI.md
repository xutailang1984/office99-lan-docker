# 网页控件与版式

Office99 网页沿用 TDesign 中按用途选择控件、区分操作层级的做法。下表是本游戏选取的尺寸。合作大厅、争霸、花园和展示厅沿用原有 HTML、原生输入和 WebGL，无需外部组件服务。

## 先定用途，再写按钮名称

| 操作 | HTML 用法 | 设计尺寸 | 示例与限制 |
| --- | --- | --- | --- |
| 主流程、返回 | `action`，主操作再加 `primary` | 144 × 40 | 创建房间、返回练习。一个操作区只突出下一步 |
| 局部工具 | `action tool` | 96 × 40 | 调整条件、交换英雄。共享的动作或目的地在旁边常显 |
| 物品操作 | `action trade` | 96 × 40 | 明确买卖和装备，价格与数量另列 |
| 单图标 | `action icon-action` | 40 × 40 | 关闭、显示密码。提供可读名称、焦点和状态 |
| 内容页签 | `action tab` | 96 × 40 | 导航标明当前页，内容切换保留选中态和键盘行为 |
| 二选一 | `segments` | 外高 40，内高 36 | 两段平分。透明单选框覆盖完整热区，文字独立居中 |

短名称通常用二至四字。用实际字形、图标和间隔核实两侧留白。容量不足先去掉重复信息。比如「换乘」旁持续显示「发育路河口」。避免把删除冒险、删除记录和放弃携带都简写成「删除」。忙碌态、禁用原因和失败重试须同样能读懂。按钮名称变化时保留原动作标识、权限判断和事件处理。

```html
<button class="action primary" type="submit">创建房间</button>
<button class="action tool" type="button">调整条件</button>
<div class="segments" role="radiogroup" aria-label="冒险模式">
  <label><input type="radio" name="mode" value="multi" checked><span>多人冒险</span></label>
  <label><input type="radio" name="mode" value="solo"><span>单人冒险</span></label>
</div>
```

## 同一版式如何适配窗口

- 公共样式在 [controls.css](../client/platform/controls.css)。内容宽度上限 1184，常规外边距 32、内边距 24、面板间距 16。较窄窗口两侧收至 16。紧凑页头和标题区从 72 和 112 收至 56 和 72。空间紧张时换行或改成单列，操作按钮保持用途尺寸，分段按钮按同组平分。
- 标题、状态、操作各自占位。腾出的宽度留给说明和列表。图标加文字一起居中。带编号的地点、角色卡片和物品行按内容列对齐。战斗技能、按键、摇杆和场景热点沿用游戏操作区，专门检查点击范围和相互遮挡。
- 网页内的 Godot 菜单用 [web_controls.gd](../client/survival/web_controls.gd) 的 `decorate` 和 `tabs`。仅在网页分支启用，尺寸使用游戏逻辑坐标。随画布缩放时检查实际落点和聊天展开后的空间。
- [大厅](../client/platform/index.html)、[争霸](../client/moba-web/index.html)、[展示厅](../tools/nightshift/web/studio.html)、[花园](../tools/campus/app.html) 各管本页组合。离线花园构建时内嵌公共样式。修改可编辑源后重新导出，并对导出结果复验。

## 手动回归

按 [Mac 开发指南](MAC-HANDOFF.md) 安装服务端依赖并准备浏览器。设置 `OFFICE99_SMOKE_BROWSER_DIR` 为本机装有 Playwright 的程序目录，可用 `OFFICE99_SMOKE_CHROMIUM` 指定 Chromium 可执行文件。仓库根目录运行以下命令。

```sh
node tools/nightshift/check-controls.mjs
node tools/test-local-deploy.mjs --browser
```

第一项自建临时回环服务和空存档，实测冻结包登录、大厅、新建、继续及自由试用。四档窗口检查常用按钮外框和文字范围，鼠标切换单人、方向键返回多人，再核两边的文字居中及焦点。输出含冻结包指纹，结束自动释放。第二项覆盖双模式部署、重启和真实输入。改到战斗、房间、受邀权限、入职、测量和人机结算时，还要触发对应分支，核操作前后的实际状态与效果，见[玩法验收](TESTING-AND-ACCEPTANCE.md)。
