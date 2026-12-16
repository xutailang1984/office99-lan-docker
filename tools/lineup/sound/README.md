# Office99 · 声音工程

直接听 masters/score.flac 或 masters/spotlight.flac。想只听动作，请打开 masters/spotlight-fx.flac。同一支影片的各条长轨都从零秒对齐。立体声 48 kHz，24 位。授权与片段结构见同目录 SOUND.md。该文档的网页跳转用于配套战术室，在本包内可直接查阅说明和来源。

- 编曲可以在任意支持多轨 MIDI 的音频工作站中打开 Office99.mid。音乐单独调节用 stems 下的六轨。成片的听感还受压缩、动态避让和空间混音影响。
- 如果随附竖屏片，vertical/vertical.flac 为 35 秒独立混音。vertical/take.json 列出训练场每次实际触发的音效，frame 按每秒 30 帧、第一帧为 0 计，mix.json 记录对应采样位置。只使用新版动作声，避免上下两套声音互相遮盖。
- fx 下是单独设计的动作声。cues.csv 对应同路版，solo-cues.csv 对应单人版。时间为绝对秒数，gain 为线性增益，speed 为播放速率，pan 从 −1 左到 1 右。
- evidence/foley.json 中 layers 一项按声音索引制作层。每层依次为素材键、偏移毫秒、分贝修正、变速、声像，后面可以追加裁切起点秒、时长秒、低通和高通频率。assets 和 samples.json 给出原素材定位。声音库的直接散件、乐器包和拟音包不重复随附。
- 同一动作原始母带与网页音库的频谱记录在 evidence 下的 audio-new.json 与 audio-previous.json，逐条差值见 audio-criterion.json。匹配后的逐段响度与 4 倍采样峰值在 audio-match.json。重建对照时需同时保留上版的 64 个动作、5 条母轨和网页音库。
- 原始输入按 CC0 来源手动触发下载。来源散列在 get_samples.py 和 samples.json 中。脚本不上传文件。使用本地已校验样本时可离线重做。

## 在本地重新生成

进入本包的 source 目录，准备 Python 3.12、uv、curl、FFmpeg 和 libmp3lame。执行环境和输出位置可改为其他空闲目录。仅第三段中 get_samples.py 会下载公开声音素材。安装 Python 依赖也可能访问软件源。

```sh
export LINEUP_DEPS="$PWD/.runtime/sound/work"
export LINEUP_OUTPUT="$PWD/.runtime/sound/metrics"
export LINEUP_DELIVERY="$PWD/.runtime/sound/deliverables"
export PYTHONDONTWRITEBYTECODE=1
mkdir -p "$LINEUP_DEPS" "$LINEUP_OUTPUT" "$LINEUP_DELIVERY" docs/lineup/assets

uv venv --python 3.12 "$LINEUP_DEPS/venv"
PY="$LINEUP_DEPS/venv/bin/python"
uv pip install --python "$PY" -r tools/lineup/sound/requirements.txt

"$PY" tools/lineup/sound/get_samples.py

"$PY" tools/lineup/sound/score.py
"$PY" tools/lineup/sound/effects.py
"$PY" tools/lineup/sound/spotlight.py
```

如需重建随附的竖屏片声音，可在上述步骤完成后，在 source 目录运行 `"$PY" tools/lineup/sound/portrait.py ../vertical`。这会在音频输出目录写入 vertical.wav，并更新竖屏工程的混音测量记录，建议使用解压副本。

得到的母带、各轨 WAV 和 MIDI 位于 .runtime/sound/work/audio/print。网页小体积声音库写入 docs/lineup/assets/sound.js。原始波形为浮点 WAV，工程包里的 FLAC 是 24 位定点量化版本。读回时逐样本比较，误差检查见 evidence/flac.json。
