# DreamOmni3 Project Page

Official project page for **DreamOmni3: Scribble-based Editing and Generation**.
It presents editing and generation examples, model comparisons, the paper, and
the DreamOmni3Bench dataset.

## Development

Requires Node.js `>=22.13.0`.

```bash
npm ci
npm run dev
```

## Validation and deployment

```bash
npm test
npm run export:pages
```

`npm run export:pages` produces the static `site-dist/` bundle. Pushes to
`main` are deployed automatically by `.github/workflows/pages.yml`.

## Content

- `app/`: page layout, styles, and example metadata
- `public/showcase/`: task-organized input/result examples
- `public/qualitative/`: model-comparison examples
- `public/media/scribble-vs-binary-mask.svg`: input-scheme comparison
- `public/DreamOmni3_TPAMI.pdf`: paper
- `scripts/normalize-example-images.py`: non-cropping image normalization
