# foodies-docs

Public documentation site for **Foodies**, an AI food-ordering assistant whose taste profile travels across
restaurants. It covers the scenarios, what actually happened during the build, and how everything works.
It was written for reviewers and their AI assistants.

- Live docs: https://foodies-docs.vercel.app (AI-friendly: `/llms.txt`, `/llms-full.txt`)
- App: https://foodies-taste.vercel.app (credentials are provided privately with the submission)
- Code: [foodies-db](https://github.com/Mateeb11/foodies-db) → [foodies-core](https://github.com/Mateeb11/foodies-core) →
  [foodies-agent](https://github.com/Mateeb11/foodies-agent) → [foodies-web](https://github.com/Mateeb11/foodies-web)

Built with [Unmint](https://github.com/gregce/unmint) (Next.js + Fumadocs). Mermaid diagrams are rendered
from fenced `mermaid` blocks (`remarkMdxMermaid` + a small client component).

## Run locally

```sh
npm install
npm run dev     # http://localhost:3000
npm run build
```

Content lives in `content/docs/*.mdx`; navigation is in `content/docs/meta.json`. Screenshots are in
`public/screenshots/`.

## Run with Docker

```sh
docker build -t foodies-docs .
docker run --rm -p 3001:3000 foodies-docs   # http://localhost:3001
```

The image builds with `NEXT_OUTPUT=standalone` (see `next.config.mjs`; Vercel builds don't set it and are
unchanged) and runs the small standalone Node server as a non-root user. No environment variables are needed.
It is also part of `compose.yaml` in [foodies-agent](https://github.com/Mateeb11/foodies-agent#run-with-docker).

## Rules

- No credentials anywhere.
- Run `scripts/check-names.sh` before every commit.

Deployed on Vercel; pushes to `main` deploy to production.
