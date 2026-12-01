# End Card Generator

Data-driven kinetic type end cards for ads, built with [Remotion](https://www.remotion.dev) (React + TypeScript).

One JSON file with the brand info goes in. Three MP4 files come out: **16:9**, **1:1** and **9:16**, ready for broadcast cutdowns and social delivery.

## What it renders

A 5-second end card (150 frames at 30 fps):

- accent bar wiping in from the left
- logo (or brand name) popping in with a spring
- headline and tagline animated word by word (kinetic type)
- call-to-action button and URL arriving last
- fade to black on the last 10 frames

The layout scales from the shortest side of the frame, so the same component works in every aspect ratio without separate designs.

## What drives the output

Everything comes from a JSON file in `/data`, validated with a Zod schema:

```json
{
  "brand": "Aurora Soda",
  "headline": "Taste the summer",
  "tagline": "New sparkling citrus flavor",
  "cta": "Find it near you",
  "url": "aurorasoda.example",
  "logo": "logo.png",
  "colors": { "background": "#D7263D", "accent": "#FFFFFF", "text": "#FFFFFF" }
}
```

`logo` is optional (a file inside `/public`). Without it, the brand name is used as a wordmark.

## How to use

```bash
npm install
npm run studio                               # preview and tweak in the browser
npm run render -- data/aurora-soda.json      # render all 3 formats
```

Files are exported to `/out` as H.264 MP4 (CRF 18, yuv420p), for example:

```
out/aurora-soda_16x9.mp4
out/aurora-soda_1x1.mp4
out/aurora-soda_9x16.mp4
```

To render a single format:

```bash
npx remotion render src/index.ts EndCard-9x16 out/card.mp4 --props=data/aurora-soda.json
```

## Project structure

```
src/EndCard.tsx      the animated end card + props schema
src/Root.tsx         the three compositions (16:9, 1:1, 9:16)
data/*.json          brand data for each end card
scripts/render-all.mjs   renders every format for one data file
remotion.config.ts   codec and quality settings
```

## Why

On real ad deliveries, the end card is rebuilt for every format and every client. This turns it into a template: change the JSON, render, deliver.

Built by João Pedro Bueno Dias, with AI-assisted coding (Claude).
