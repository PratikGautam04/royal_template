# Royale Display

Responsive product and showroom portfolio built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Development

Requirements: Node.js 20.19+ on the 20.x line, or 22.12+; npm. Node 24 was used for verification.

```sh
npm ci
npm run dev
```

The development site is available at http://localhost:3000. No environment variables, API keys or database are required.

```sh
npm run lint       # TypeScript strict checks; unused declarations
npm test           # Local media and sitemap integrity
npm run build      # Generates dist/
npm run check      # Type checks, asset tests and build
npm run preview    # Serves the production build locally
```

## Structure

- `src/App.tsx`: route resolution and shared layout.
- `src/components/`: active homepage and detail-page components, interactive galleries and dialogs.
- `src/data/royaleData.ts`: company details, legacy product catalogue, technical dimensions, projects and testimonials.
- `src/data/productGallery.ts`: nine featured collections, media order and covers.
- `src/lib/`: shared contact validation, WhatsApp URL generation and page metadata.
- `src/index.css` and `src/components/ClienteleSection.css`: shared responsive styling.
- `public/`: original photos, monochrome client logos, drawings, optimized videos and hosting files.

The homepage advertises nine collections. All 21 valid product IDs (including older direct links) and seven project URLs are retained. To add a product/project, update the data and `public/sitemap.xml`; add matching media under `public/`. Product and project videos are assigned through their `videos` arrays. The video modal appears only when a video exists.

## Deployment

Run `npm ci` and `npm run build`, then publish the **dist/** directory. Netlify's `_redirects` and `_headers` are copied automatically; Vercel reads the root `vercel.json`. On other hosts, configure SPA history fallback for detail routes and apply equivalent security headers. Deploy only build output, not source or node_modules.

The canonical domain and sitemap use the original configured Royale Display domain; confirm this is the live production hostname before deployment.

## Contact and catalogue

No server-side lead capture exists. Contact and catalogue request forms validate input and open a prefilled WhatsApp message. Visitors must send the message themselves. No lead records are kept by the site. The direct-download option is the supplied text profile summary, not an official PDF catalogue.

Confirm the primary sales phone number in `ROYALE_COMPANY_INFO` before launch. To replace the text summary with an approved catalogue, add the PDF in `public/` and update the download link in `DownloadProfileModal.tsx`. A real CMS, persisted lead capture and approved legal pages require separate implementation.

See HANDOVER.md for audit findings, test evidence, and outstanding production decisions; removal-manifest.json records every removed source file.
