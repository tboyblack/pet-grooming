This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Google Search Console

1. Add and verify the canonical URL-prefix property `https://www.bocapetgrooming.com/` in [Google Search Console](https://search.google.com/search-console), or verify a Domain property through DNS. For HTML tag verification of the URL-prefix property, set the `GOOGLE_SITE_VERIFICATION` environment variable to the tag's `content` value (not the full HTML tag) in the deployment environment before building. For local testing, use `.env.local`.
2. Deploy the site and complete the ownership check in Search Console. The verification metadata is emitted only when `GOOGLE_SITE_VERIFICATION` is set.
3. Submit `https://www.bocapetgrooming.com/sitemap.xml` in Search Console's **Sitemaps** report. The live sitemap is also referenced by `/robots.txt`.
4. Use **URL Inspection** on the canonical homepage to check Google's crawl and indexing status. Submitting a sitemap or requesting indexing does not guarantee inclusion in Search results.
