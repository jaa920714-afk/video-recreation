# video-recreation

Explainer videos built as animated HTML pages, rendered frame by frame with Playwright, and joined with an AI voiceover by ffmpeg.

## Videos

| Folder | Video | Language | Length | Voice |
|---|---|---|---|---|
| `3d-shorts-tutorial/` | How to make 3D Shorts in Google Gemini (tutorial, clean white style) | English | 2:25 | Brian |
| `nproventube-5-galtiyan/` | नए YouTube चैनल की 5 गलतियाँ (whiteboard style, for NProvenTube) | Hindi | 1:59 | Bunty |

Each folder holds:
- the finished video (`.mp4`, 1920×1080, 30 fps)
- the voiceover (`.mp3`)
- the title, description and tags (`.md`)
- `source/index.html`: the animated page the video is rendered from

`nproventube-5-galtiyan/` also has the thumbnail (`nproventube-thumbnail.png`, 1280×720) and its source (`source/thumbnail.html`).

## How a video is built

Each `source/index.html` exposes `render(t)`, which draws the frame at time `t` (in seconds), and `DUR`, the total length. Scene times are set by hand to match the voiceover.

Requirements: Node with Playwright (Chromium), ffmpeg, and the fonts Inter (English video), Mukta and Poppins (Hindi video), and Noto Color Emoji.

Preview a few frames as JPEGs:

```bash
OUT=/tmp/prev node tools/preview.js "$PWD/nproventube-5-galtiyan/source/index.html" 5 20 60
```

Render frames `START` to `END` into an MP4 (30 fps):

```bash
node tools/render.js "$PWD/nproventube-5-galtiyan/source/index.html" 0 3570 /tmp/video.mp4
```

Add the voiceover:

```bash
ffmpeg -i /tmp/video.mp4 -i nproventube-5-galtiyan/nproventube-voiceover-bunty.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -af apad -shortest out.mp4
```

The full Hindi video is 3570 frames (119 s); the English tutorial is 4350 frames (145 s). To render faster, split the frame range into parts, render them in parallel, and join them with ffmpeg's concat demuxer.
