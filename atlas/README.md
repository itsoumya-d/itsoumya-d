# Project Atlas

An interactive map of 14 projects by Soumya Debnath. The profile README is the index; this is the room you walk into.

## What is interactive

- Every project card carries a live **Hairline** figure that answers the pointer.
- Hovering a card starts its motion, lights its pixel field, and opens the figure's caption.
- Clicking a card opens a project file with the full description, stack, proof, source links, and keyboard navigation.
- The domain filters and search narrow the map without reloading.
- The hero Terrain figure responds to the pointer and can replay its six-second introduction.

## Run it

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build it

```bash
npm run build
```

The production build is copied to `../docs` for GitHub Pages.

## Stack

- Vite, React, TypeScript
- [`@lucasmarkes/hairline`](https://hairline.lucasmarkes.com) for the interactive isometric figures
- A canvas pixel field adapted from [Originkit's Pixel Card](https://www.originkit.dev/components/pixelcard)
- An intro choreography written as a [Prompt Motion](https://prompt-motion.com/templates) brief

## Structure

- `src/data/projects.ts` — the project map, links, proof, and figure assignments
- `src/components/Hero.tsx` — the opening field and six-second motion
- `src/components/ProjectCard.tsx` — a project as a live object
- `src/components/ProjectPanel.tsx` — the open file
- `src/components/PixelField.tsx` — the Originkit-inspired pixel surface
- `src/components/ProjectFigure.tsx` — the Hairline figure registry

## Notes

The map uses hash links, so every project has a shareable URL (`#llm-control-plane`, `#certiflow-ai`, and so on). The build is static and can be hosted anywhere.
