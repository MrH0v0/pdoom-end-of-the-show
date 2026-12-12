# The End of the Show · 末日秀

**小红心每调高一次末日概率，就能再唱一轮。直到节目学会了自己开场。**

![A heart in a bow tie sings into a brass microphone](art/cover.webp)

A heart hosts a doomsday variety show. Every prediction buys another encore. Eventually the show can go on without him. An original Canvas 2D music video for *I’m Upping My P(doom)*, made by [MrH0v0](https://github.com/MrH0v0) with ChatGPT.

**59 shots · 4,700 frames · 1920 × 1080 · 30 fps · 2:36.67**

[原曲 / Soundtrack](https://github.com/MrH0v0/pdoom-end-of-the-show/releases/tag/v1.0.0) · [分镜 / Storyboard](SPEC.md) · [运行 / Run](#run) · [MIT](LICENSE) · [Credits](CREDITS.md)

## 请留意那条红线

在 00:53，连着电视的红线把主持人关进笼子。到了 01:29，脚下那条链表丢了尾巴，他又需要线那头的手把自己拉上来。

最后一次谢幕时，试着数数台下还有几个观众在眨自己的眼。

![Six frames from the animation](art/story.webp)

同一首歌的另一种演绎 · [Hold On / 别松手](https://github.com/MrH0v0/pdoom-hold-on)

## Run

**直接看**　下载并解压仓库，打开 `index.html`。点击画面或按空格播放，拖动时间条定位，左右键跳转五秒。默认无声。选择 **载入音频** 可同步播放有权使用的本机音频，文件只在本机读取。

**Quick preview**　Open `index.html` in a modern browser, then click the canvas. No build or server is needed. Use **Audio** to select your own local track. The animation runs without it. The [release](https://github.com/MrH0v0/pdoom-end-of-the-show/releases/tag/v1.0.0) provides the media separately from the source code.

### Render

Use Node.js 22+, npm and FFmpeg with libx264. Run these commands from the project root.

```sh
npm ci
npm test
npm run sample
npm run silent
```

| Command | Result |
| --- | --- |
| `npm test` | Paint all 59 shots in both directions and compare frame hashes. |
| `npm run sample` | Three seconds at 640 × 360 in `review/reel-0-90.mp4`. |
| `npm run silent` | The full silent film in `review/silent.mp4`. |
| `npm run poster` | `review/Poster.jpg` |
| `node render.cjs still detail 1920 1 5.1 55.5 94` | Three full-size PNGs in `review/`. |

### With sound

Download [`pdoom.mp3`](https://github.com/MrH0v0/pdoom-end-of-the-show/releases/download/v1.0.0/pdoom.mp3) into `assets/` or supply your own authorized recording at `assets/pdoom.mp3`. The reference cut starts at 0 and runs 156.65 seconds. You also need Python 3.11+, FFmpeg and ffprobe on PATH. The commands below overwrite the named outputs.

```sh
python -m pip install -r requirements.txt
npm run render
npm run finish
npm run verify
```

输出 `Astra-Pdoom-1080p.mp4`。内嵌 39 条可选中文典故注释。验证脚本逐帧解码，核对字幕，并在八个位置比较音频同步。`npm run portable` 可另存 720p 版本。

### Edit the film

- [src/cues.js](src/cues.js) and [SPEC.md](SPEC.md) map seconds and frame numbers to shots.
- [src/cast.js](src/cast.js) draws the performers. [src/project.js](src/project.js) choreographs the transitions.
- [src/one.js](src/one.js), [two.js](src/two.js), [three.js](src/three.js) and [four.js](src/four.js) stage the four acts.
- [src/score.js](src/score.js) contains the bass, vocal-band and onset levels at 100 Hz. Running `python analyze.py` replaces these values from the local audio. A different arrangement may require retiming cuts.
- 字体使用系统安装的 Cooper Black、Impact、Brush Script MT、Franklin Gothic Heavy 和 Microsoft YaHei 等。缺失时会回退，文字尺寸可能变化。

## License

Original animation code, drawings and documentation are released under the [MIT License](LICENSE). See [credits and exclusions](CREDITS.md) for music, typography and third-party marks.
