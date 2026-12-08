# Writing

Each post is one Markdown file in this folder. The filename is the URL:
`my-first-post.md` becomes `/writing/my-first-post/`.

Start the file with front-matter:

```
---
title: What I learned moving a RAG pipeline to Lambda
date: 2026-12-10
summary: One or two sentences shown on the index and in link previews.
layer: ai
tags: aws, rag, lambda
---

Your post in Markdown starts here.
```

- `title` and `date` (YYYY-MM-DD) are required.
- `layer` picks the wire colour: `hardware`, `firmware`, `backend`, `ai` or `contact` (default).
- `tags` is an optional comma-separated list.
- Add `draft: true` to keep a post out of the production build while you write it.
  Drafts still show when you run `npm run dev`.

Until the first post is published, the Writing page shows an empty state, stays out of the
sitemap, is marked noindex, and is left out of the main navigation.
