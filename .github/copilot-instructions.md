# Copilot instructions

## Project conventions

- This is a React 19 and Next.js 16.5 project using the App Router under `src/app/`. Use TypeScript and follow the existing component and naming conventions.
- Before using or changing a Next.js API, consult the matching guide in `node_modules/next/dist/docs/app/`. This project’s installed Next.js version may differ from examples or prior knowledge; follow current docs and deprecation guidance. Preserve the Next.js-managed guidance in the root `AGENTS.md`.
- Prefer React Server Components. Add `'use client'` only to components that need browser APIs, state, effects, or event handlers, and keep the client boundary as small as practical.
- Prefer server-side rendering and static rendering when appropriate. Avoid moving data fetching or non-interactive page content to the client without a clear need.
- Use `next/link` for internal navigation and `next/image` for content images. Supply meaningful alternative text, appropriate sizing, and loading priority only for above-the-fold imagery.
- Keep shared business and site details in `src/app/data/site.ts`; do not duplicate or invent business facts in page copy, metadata, or structured data.
- Follow the existing styling approach: Tailwind CSS 4 utilities and shared styles in `src/app/globals.css`. Preserve existing design tokens and responsive behavior.
- Keep components accessible: use semantic HTML, correctly associated form labels, keyboard-operable controls, visible focus states, and a logical heading hierarchy.

## SEO and content

- Use the Next.js App Router Metadata API (`metadata` or `generateMetadata`) in server layouts/pages. Set accurate, distinct titles and descriptions; use the existing root title template and `metadataBase` where appropriate. Consult the installed Next.js metadata guide before changing metadata APIs.
- Set canonical URLs deliberately and keep canonical, Open Graph, Twitter, sitemap, and structured-data URLs consistent with `siteConfig.url`. Avoid duplicate or contradictory metadata.
- Provide page-specific Open Graph/Twitter titles, descriptions, and real, crawlable image assets when useful. Verify image paths, dimensions, and descriptive alt text.
- Maintain `src/app/sitemap.ts` and `src/app/robots.ts` as Next.js metadata route files when routes change. Include only canonical, indexable pages in the sitemap; do not block public content needed by crawlers.
- Keep JSON-LD valid and aligned with visible page content and verified business details. Use the most specific accurate schema type; never fabricate reviews, ratings, services, locations, or claims. Structured data does not guarantee enhanced search results.
- Write useful, original content for visitors first. Use natural language and relevant local terms where appropriate; avoid keyword stuffing, repetitive doorway pages, and unsupported SEO promises.
- Use one clear page-level `h1`, meaningful section headings, descriptive link text, and crawlable links. Do not rely on images, client-only rendering, or scripts alone to expose important content.
- Preserve performance and mobile usability: minimize client JavaScript, avoid layout shifts, optimize images and fonts, and keep interactive content responsive.

### Google indexing

- Keep production pages intended for search discoverable and crawlable: return a successful response, provide useful content in the rendered page, use a consistent canonical URL, and avoid accidental `noindex` directives.
- Keep `src/app/sitemap.ts` limited to canonical URLs that should appear in search. Use `lastModified` only when a reliable content update date is available; do not generate false or constantly changing dates. Ensure `src/app/robots.ts` references the absolute sitemap URL for `siteConfig.url`.
- Do not use `robots.txt` as a way to remove a URL from search results. If a page should be excluded, allow crawling so Google can see its `noindex` directive, and omit it from the sitemap. Do not combine a crawl block with a requirement for Google to process `noindex`.
- Avoid contradictory indexing signals, such as a `noindex` page in the sitemap or a canonical URL that points to a different domain or non-equivalent page. A sitemap or canonical is a hint, not a guarantee that Google will index or select that URL.
- For deployment or indexing investigations, use Google Search Console to verify the production property, inspect representative URLs, review indexing/crawl reports, and submit the sitemap when appropriate. Request indexing for meaningful new or updated pages when needed; do not automate repeated requests or promise inclusion or ranking.
- Do not use Google's Indexing API for ordinary business pages; it is intended only for its documented eligible content types. Protect staging or private content with access controls rather than relying on `robots.txt`.

## Validation

- For code changes, run the smallest relevant check available; use `npm run lint` and `npm run build` when changes affect application code, routing, metadata, or SEO output.
- For SEO changes, verify the rendered metadata and generated `sitemap.xml`/`robots.txt` behavior when practical, not just the source definitions.
