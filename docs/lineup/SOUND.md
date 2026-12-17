# Office99 · 战斗拟音与配乐

十人共用 64 段实录素材制作的音色。进入[分轨试听](index.html#listening)可以单独听材料。训练场和联机按起手、出手、命中与打断触发。投影讲师五枚镜片共用一次启灯，命中才有快门。广播搭子成功解控才有断扣声。茶水搭子夹中塔身会有机械锁响。

展示片按十位同事分章。每人依次演示普攻、Q、E、R 和联动，章节时长随实际动作变化。展示厅、影片中的拟音从同一组 30 步战斗记录读取。制作脚本见 [showreel.mjs](../../tools/moba/showreel.mjs) 和 [reel.py](../../tools/moba/reel.py)。实机按距离和视角调整响度、声像，同一时刻重复的同类声做合并处理。

## 声音来源与工具

使用公开授权的录音作原料。在本地按分镜写 MIDI，用实录采样编排，再对动作声逐层剪切、变速、叠加、设置声像、空间、均衡和动态。工具包括 Mido、NumPy、SciPy、libsndfile、Pedalboard、pyloudnorm 与 FFmpeg。浏览器按需解码，不执行离线配器。没有向外部生成服务上传游戏内容。

- 乐器取自 [Versilian Studios 社区版管弦库](https://versilian-studios.com/vsco-community/) 的 [固定版本](https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e)。校验 123 个候选录音，配乐实际调用 100 个，动作合成另有 30 个乐器录音引用，两组有交集。
- 纸张、文具、相机和饮品来自 [OwlishMedia 的录音](https://opengameart.org/content/202-more-sound-effects)。金属、木料、书本和锁扣来自 rubberduck 的[金属与木材](https://opengameart.org/content/100-cc0-metal-and-wood-sfx)和[道具音效](https://opengameart.org/content/80-cc0-rpg-sfx)。
- 书本、布料等来自 [Kenney 的道具音效](https://opengameart.org/content/50-rpg-sound-effects)。撞击与魔法层取自 [untamedpixels 汇编](https://opengameart.org/content/150-combat-sound-effects)，所用文件的来源编号为 s01、s02、s06、s07、s08，分别对应 Cosmo Myzrail Gorynych、Kenney 与 lentikula，详见包内原始来源清单。
- 以上录音按所列来源的 [CC0](https://creativecommons.org/publicdomain/zero/1.0/) 声明使用。下载的五个原始包按 SHA-256 校验，乐器录音按固定提交的 Git 对象哈希校验。交付文件保留加工成品、来源和可复查的处理方式，原素材包不随附。
