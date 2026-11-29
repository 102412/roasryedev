# Roas Rye Development frontend

Mobile-first marketing site for Roas Rye Development, built as a dependency-free static frontend.

## Run locally

```bash
npm run dev
```

Run `npm run lint` and `npm run build` before release. The deployment files are created in `dist/`, with a ready-to-share copy in `outputs/roas-rye-development/`. No dependency install is required.

## Update content

- Update package details, demo labels, and demo URLs (when available) in `index.html`.
- Demo links are intentionally omitted until working URLs are supplied; add an anchor only when the URL is live.
- Page structure and wording are in `index.html`; integration settings are in `site.js`; visual design is in `src/styles.css` and `combined.css`. The build generates separate Home, Work, Services, and Contact pages; edit their titles, descriptions, canonical domain, sitemap and robots settings in `scripts/build.mjs`. Update the canonical domain there when a custom domain is connected.
- The **Make it yours** tab is a live presentation control. It intentionally affects only the visit and does not persist settings.

## Local Barn Outfitter demo

The fictional farm shop is in `demo-barn/` and is published at `/demos/local-barn/`. Edit the product list, example prices, source links and categories in `demo-barn/store.js`; product photos and the supplied recolored logo are in `demo-barn/assets/`. The address and phone are intentionally placeholders. Prices are snapshots from the linked retailer, not live inventory. The cart is stored only for the browser session, and checkout is a visual demonstration that does not collect payment details or place orders. The demo is marked noindex. Verify permission to use product imagery before using it beyond this portfolio demo.

## JJ’s Mobile Detailing demo

The fictional mobile detailing site is in `demo-detail/` and published at `/demos/jjs-mobile-detailing/`. Services, vehicle size charges, add-ons, and travel pricing are defined in `detail.js`; the first 25 miles are included and each additional one-way mile is $5. Distance is entered manually. Booking is a browser-only simulation: it sends no data, reserves no appointment, and collects no payment. Replace the demo images and business details when supplied.

## Ray Family Roofing demo

The fictional roofing site is in `demo-roof/` and published at `/demos/ray-family-roofing/`. Service and price examples are in its HTML, and the interactive estimate request is in `roof.js`. The request is a browser-only simulation: no data is sent, no appointment is reserved, and no payment is collected. The property photo is illustrative.

## Ready-to-Use Website

The $299 offer and its terms are in `index.html`. The short inquiry form is selected by `/contact/?offer=ready` and uses `ready.js` with the existing Web3Forms configuration from `site.js`. Its phone-or-email input is required, and its success message appears only after Web3Forms accepts the submission. Hosting duration, custom domain terms, and third-party subscription costs for this offer have not been specified.

## Lead capture

The project inquiry form uses Web3Forms. Its notification recipient and spam settings are managed in the Web3Forms dashboard; the current form is configured for the owner's Google inbox. The form reports success only when the provider confirms acceptance.

1. For email handoff, put the supplied address in `contactEmail` in `site.js`; the completed fields open the visitor’s email app with a drafted message.
2. For Web3Forms, add the form's public access key to `web3FormsAccessKey` in `site.js`. The form sends `multipart/form-data`, shows a loading state, and displays success only after Web3Forms confirms acceptance. Web3Forms describes this key as a public form identifier, not a secret API key.
3. Never put secret provider API keys in frontend code.

## Package interview

Basic, Pro, and Advanced pricing buttons open the five-step interview in `order/`. The selected package is stored in the current browser tab and included with the answers sent through the same Web3Forms inbox as the contact form. The build reads the public Web3Forms form identifier from `site.js` into the generated interview script. No payment is collected. The session check guides navigation; it is not authentication or a security boundary.

## AI styling and website descriptions

`api/ai.js` is a Vercel function using OpenRouter free model routing. Set `OPENROUTER_API_KEY` as a **server-side** Vercel environment variable and redeploy. Do not put it in client code. The frontend sends a visitor's style prompt, or readable text from a visitor-supplied public website, to OpenRouter and its model providers. Depending on the selected model and account settings, prompts may be retained or used for training. Free models can be unavailable and typically have a shared 50 requests/day limit; review provider privacy settings. The suggested description is included in the inquiry only when the visitor opts in. Website screenshots are not implemented.

The website reader accepts HTTPS on port 443 only, rejects IP literals and non-public DNS answers, pins the checked IPv4 address, rejects redirects, and limits time and response size. IPv6-only sites and sites requiring redirects or JavaScript rendering won't be analyzed. The function has a best-effort per-instance burst limit. Vercel also has a shared firewall rule limiting /api/ai to 10 requests per minute per IP; this does not cap total distributed traffic. The OpenRouter key has a $10 lifetime credit limit, and the code uses free routing. Monitor usage and provider limits before enabling paid models. Vercel's separate function usage may also be billed depending on the plan.

## Deploy

This is Vercel-compatible: import the repository, use `npm run build` and output folder `dist`. AI requires `OPENROUTER_API_KEY` in Vercel. The dependency-free `npm run dev` static preview cannot run Vercel functions; use Vercel's local function tooling or deploy a preview to exercise the API.

## Search and local marketing

The build creates canonical URLs, page-specific titles and descriptions, `sitemap.xml`, `robots.txt`, and a share image. The service area is Lawrenceburg, Lexington, and surrounding communities. The current Vercel domain is verified in Google Search Console for the owner account, and the sitemap was submitted. Keep the Google verification meta tag in place; repeat verification and update the canonical domain if the site moves to a custom domain. Add real demo URLs and client-approved work when available; the current examples are concepts. A Google Business Profile requires eligibility and verification.
