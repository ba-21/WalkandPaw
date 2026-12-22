# Walk'n Paw

Walk'n Paw is a German-language, single-page website for Liane Wille’s dog walking service in Magdeburg. React 19, TypeScript and Vite generate a static homepage. The main content is available before JavaScript runs. Contact, map and legal dialogs load on demand.

## Local setup

Use Node.js 24 and npm to match the tested environment. ESLint 10 requires Node.js 20.19+ on the 20.x line, 22.13+ on the 22.x line, or 24+.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. For browser tests, install Chromium once with `npx playwright install chromium`.

## Where to make changes

| Path | Purpose |
| --- | --- |
| `src/App.tsx` | Section order and active dialog |
| `src/components/` | Page sections, shared controls in `ui/` and dialogs in `modals/` |
| `src/content/` | German copy, contact information and image references |
| `src/style.css` | Layout, typography, responsive rules and animations |
| `src/utils/` | Shared helpers |
| `public/assets/` | Images, icons, fonts and the social preview |
| `index.html`, `vite.config.ts` | HTML template, metadata and build configuration |
| `tests/`, `playwright.config.js` | Chromium tests and local test servers |

### Edit content

Edit the corresponding JSON file in `src/content/`. Keep its keys and value types intact. For example, edit `packages.json` for service packages and `welcome.json` for the main heading and introduction. Add photographs under `public/assets/images/` and reference them in `gallery.json` with paths beginning with `/assets/images/`. Include descriptive German alt text.

Update phone, email and Instagram details in `business.json`. Keep the digits in `tel` and `phoneDisplay` consistent. Preserve the `{tel}` and `{email}` placeholders in `legal-impressum.json`. In Pages CMS, open **Marketing Site → Business contact details** to edit the public email and form recipient. Enter the email address only. The FormSubmit endpoint is fixed in `ContactModal.tsx`. Edit loading and error messages under **Modals → Dialog loading and error messages**. Submitting the form sends data to that external service.

The combined **Pakete & Preise** section uses `packages.json` for flexible bookings and general conditions. Edit weekly frequencies, monthly euro amounts, planned absence days, extras and enquiry copy in `subscription.json`. The gallery displays all four photos directly. The four approved testimonials in `reviews.json` appear beside the map.

The AGB in `legal-agb.json` were imported from the public `/agb.html` on 2026-12-21. Keep the clause order intact. Numbering is generated for sections with multiple paragraphs.

## Search and social previews

The canonical homepage is `https://www.walkandpaw.de/`. Keep the title, description, Open Graph and Twitter tags in `index.html` consistent with the visible content. The LocalBusiness JSON-LD block also contains the address and service area. Vite fills in `%tel%`, `%email%` and `%instagram%` from `business.json`.

- Keep social and structured data image URLs absolute. The preview is `public/assets/og/walknpaw-og.jpg` at 1200 × 630 pixels. Update the declared dimensions if the image size changes.
- If the domain changes, update `index.html`, `public/robots.txt`, `public/sitemap.xml` and the expectations in `tests/seo.spec.js`.
- The sitemap lists the single public page. Add a modification date only when it can be kept accurate.

## Responsive layout

The breakpoints in `src/style.css` use the browser viewport width in CSS pixels. The “Up to” rules apply cumulatively.

| Viewport width | Layout |
| --- | --- |
| 1600px and wider | The centered grid grows from 1200px at 1600px to 1440px at 1920px and caps at 1680px from 2240px onward. Text, spacing and images scale with it. |
| 1101–1599px | Twelve-column grid with a maximum width of 1200px. |
| Up to 1100px | Cards span all six columns and the header stacks vertically. |
| Up to 800px | The About section stacks vertically. |
| Up to 640px | The main grid uses one column. The phone number stays together and the map fits the card. |
| Up to 600px | Footer items stack and center. |
| Up to 400px | The logo, brand text and navigation use more compact spacing. |

Once the full header scrolls out of view, a compact bar shows the brand, section links and contact button. At 800px and below, a phone link replaces the section links. The brand returns to the top. Edit the shared labels under **Sections → Hero → Navigation and compact header** or in `src/content/hero.json`.

## Verification

Run from the repository root in a POSIX shell.

```sh
npm run lint
npm run build
npm test
TEST_PREVIEW=1 npm test
```

Playwright starts its own local server on port 5189 for development or 4189 for production preview. The interaction tests cover startup, contact details, short screens, keyboard focus and failed dialog downloads. They do not submit the form. The SEO tests check metadata, image responses, robots.txt and the sitemap. In preview they disable JavaScript to check the prerendered homepage.

For a manual check, run `npm run preview` after building. Rebuild after edits to refresh the preview.

Run `npm test -- tests/layout.spec.js` for the responsive checks alone. The suite covers 13 viewport sizes from 320px to 3840px. It checks grid width, centering and horizontal overflow, with additional checks for phone number wrapping and About card bounds on mobile, plus text sizing and image proportions on large screens. Both full test commands above include these checks.

Run `npm test -- tests/sticky-header.spec.js` to check scrolling, navigation, mobile calling links and contact dialog focus at five widths.

## Build and deployment

1. Run `npm run build`. It type-checks the project, builds the browser files in `dist/` and compiles `src/entry-server.tsx` into `dist/server/`.
2. The build automatically runs `scripts/prerender.mjs`, which replaces `<!--app-html-->` in `dist/index.html` with the rendered page. Keep that placeholder in the source template. In production, `src/main.tsx` hydrates this markup. Development starts with an empty root.
3. After verification, publish the contents of `dist/` to the static host’s web root. Exclude the build-only `server/` directory. No Node.js process is required on the host. Root-relative asset paths assume deployment at `/`.
4. Check the live homepage, social image, `/robots.txt` and `/sitemap.xml` over HTTPS. Confirm the preferred domain matches the canonical URL. Use Google Search Console to submit the sitemap and inspect indexing once you have access to the site property.
