# Appscrip PLP Assignment

Fully responsive product listing page implemented with **Next.js 14 (App Router)** and **SSR data fetching**. The layout mirrors the shared Figma reference, includes SEO-ready metadata, schema.org JSON-LD, and mock data sourced from the public [Fake Store API](https://fakestoreapi.com/).

## Getting started
```bash
npm install
npm run dev
```
Visit `http://localhost:3000` to preview the page. Because data is fetched server-side, the Fake Store API call happens during SSR with a 10-minute revalidation window. If the API is unavailable, the app instantly falls back to curated local JSON.

## Tech decisions
- **Next.js App Router** for file-based routing, metadata, and streaming-friendly SSR.
- **TypeScript** across components, shared `Product` types, and strict linting (`next lint`).
- **Single page PLP** composed of modular sections: sticky filter rail, interactive grid/list toggle, hero, email capture, and footer.
- **SEO**: page title/description/H1/H2, `metadata` export, remote images with descriptive `alt`, and ItemList/Organization JSON-LD scripts.
- **Performance**: remote image domains configured in `next.config.mjs`, `next/image` priorities for above-the-fold items, minimalist global CSS, and no heavy UI libraries.

## Deploying to Netlify
1. Create a new Netlify site and connect it to the GitHub repo `Appscrip-task-<your-name>`.
2. Set **Build command** to `npm run build` and **Publish directory** to `.next`.
3. Add an environment variable `NEXT_PUBLIC_BASE_URL` if you want canonical URLs to match your Netlify domain (optional).
4. Trigger a deploy—Netlify automatically handles SSR for Next 14 via its adapter.

## Repo requirements
1. Initialize a public GitHub repository named `Appscrip-task-<YOUR NAME>`.
2. Commit all files in this folder.
3. Push and share the GitHub + Netlify URLs as part of your submission.

## Testing checklist
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] Manually test responsive breakpoints (360px, 768px, 1280px).
- [ ] Validate forms and filters for accessibility (keyboard + screen-reader labels).

Feel free to extend the mock data, add analytics, or integrate a CMS if time permits. Good luck! 

