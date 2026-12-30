# BRAID

The website for BRAID (Bridging Research, Accurate Information, & Dialogue), at [braiders.org](https://braiders.org). It's built with Next.js and hosted on Vercel.

**This repository is public.** Anyone can read its files and history, so never add private documents, passwords or personal contact details.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm test
npm run lint
npm run cards    # regenerate the social cards in public/og (needs Chrome)
```

## Content

- `app/content.ts`: BRAIDers, resources, and which resources each BRAIDer shares. Set `listed: false` to keep someone out of the directory, search engines and sitemap while their page still works.
- `app/team/people.ts`: team leaders, facilitators, experts and students.
- `app/scholarship/publications.ts`: published papers.

Run `npm run cards` after adding a BRAIDer or resource.

## Deployment

Vercel publishes every push to `main` to braiders.org. If a build fails, the current site stays up.
