# 星藏 Lunar Atlas

A memory journal where every moment becomes a star, dated by the Chinese lunar calendar and placed in the sky of the Four Symbols (四象) and the 28 Lunar Mansions (二十八宿).

DES 112 · Cultural Time App · Xiaowen Ma · UC Davis, Fall 2026

## Live links

- **Live demo:** https://des112-f26.github.io/lunar-atlas/
- **Documentation website:** https://des112-f26.github.io/lunar-atlas/docs/
- **Are.na board ("The Shape of Time"):** https://www.are.na/ui-ux-uc-davis-v4s7pns60my/the-shape-of-time-hfgjiaaimgg

## What it is

Lunar Atlas turns research on cultural time into a way of keeping memories. Each memory gets a Gregorian date and a lunar date. Its season decides where it lives in the sky: spring in the east with the Azure Dragon, summer in the south with the Vermilion Bird, autumn in the west with the White Tiger, winter in the north with the Black Tortoise. You stand inside the sky in first person, with your memories floating in front of you as a sphere of stars.

- Choose **Demo Atlas** to explore 12 AI-generated sample memories.
- Choose **My Atlas** and **Keep a moment** to add your own. Entries stay in this browser on this device (IndexedDB). Use **Data** to export a backup or import one on another device.
- Switch between English and 中文 at any time. Cultural names stay in Chinese with an English gloss; your own words are never translated.
- Works on desktop and phone. On iPhone, open it in Safari and tap Share › Add to Home Screen to install it; it works offline.

## Files

| Path | What it is |
|---|---|
| `index.html` | The app (single file: HTML, CSS and JavaScript) |
| `sw.js`, `manifest.webmanifest`, `icons/`, `apple-touch-icon.png` | Installable phone app (PWA) and offline cache |
| `assets/demo/` | Photos for the 12 demo memories (AI-generated) |
| `docs/` | Documentation website, screen recordings, wordmark and icon |

GitHub Pages serves the app from the root of the `main` branch and the documentation website from `docs/`.

## Tools

Claude (code, visual effects and documentation website, built by prompting), ChatGPT (concept art), Are.na (research board), Figma (class board), GitHub Pages (hosting). No frameworks and no build step: plain HTML, CSS, Canvas and JavaScript.

## How I used AI

I designed by writing: I described what I wanted, looked at the result, reacted and rewrote the prompt. Claude wrote and revised the app code, the sky rendering, the bilingual interface and the documentation website from those prompts. ChatGPT generated concept art for the 28 mansion animals and the Four Symbols, used as references. The 12 demo memories and their photos are AI-generated samples and are labelled as such in the app. The research, interviews, design decisions and final judgement are my own.

## Credits

- Fonts: Inter and Noto Serif SC (SIL Open Font License), loaded from Google Fonts with system fallbacks.
- Mansion names and the Four Symbols come from traditional Chinese astronomy.
- Thanks to my interviewees: Guillermo, Andres Garcia and three classmates.
