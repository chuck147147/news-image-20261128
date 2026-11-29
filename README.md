[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/chuck147147/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/chuck147147/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

The Daily Ledger is an original 1024 × 1024 broadsheet summarizing Saturday 28 November 2026. Handwritten HTML, CSS and SVG combine cream newsprint, black ink, gold and deep red, with a night-sky lead illustration and thirteen international stories. No external images, fonts or libraries are loaded by the page.

Render with the supplied Playwright renderer:

```sh
node render.mjs
```

Then copy the PNG with Node 22 (standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The entry program copies the rendered bytes without transformation. The default output directory is `/output`.

Build status: Chromium could not launch in the authoring sandbox (`setsockopt: Operation not permitted`). Rendering is left to the orchestrator; PNG dimensions, byte size and repeat-run checksums remain pending.
