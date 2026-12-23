# Roseace website preview

A responsive Next.js App Router sample for the Roseace client review. Use Node.js 24 and npm to reproduce the tested environment.

## Local preview

Run `npm ci` once after checkout, then `npm run dev`. Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` to verify the project. Use `npm start` to serve the production build.

The contact and newsletter forms demonstrate browser validation and confirmation only. They do not store entries, send email or create subscriptions. Sales, phone and partner links are real. The contact page embeds the original Google Maps location.

## Content map

| Route | Original content and presentation |
| --- | --- |
| `/` | Six rotating partner banners, Welcome To Roseace, Who We Are, Our Trusted Clients, footer |
| `/our-partners/` | Directory of the six partners in the original menu |
| `/icon-life-saver/` | Water purification and LifeSaver product range |
| `/cross-match-technologies/` | Biometric solutions and scanner groups |
| `/pradotec/` | Mobile, desktop, transport and enrollment devices |
| `/rs-components/` | Industrial electronics, purpose and product literature |
| `/microbit/` | Educational Foundation, mission and values |
| `/4d-systems-pty-ltd/` | Graphics solutions and mission |
| `/contact-us/` | Reach Us, Send Us Your Queries and map |

The header links to Home, Our Partners and Contact Us. The homepage starts with RS Components. Its carousel supports arrow keys and touch. The full-color client strip scrolls continuously and rotates the original five value statements. Hovering over the logos or focusing a logo with the keyboard pauses both the strip and the statements. Both carousels respect reduced motion. The company introduction, manufacturer list and principles expand in place to limit scrolling.

## Editing and review

- The company introduction expands in place. The same button follows the last bullet when open. Partner pages use a shared banner and photo gallery. Select a thumbnail to preview it, then select the large image to open the original in a new tab.
- Header text, banners, cards and section entrances use CSS animations. Reduced motion keeps the logo text visible and switches off automatic carousel movement and entrance effects.
- `src/content/` contains text, contact information, manufacturer marks, client links and partner profiles adapted from the [Roseace site](https://roseace.com.pk/). The homepage banners use condensed copy and illustrative generated images. Product galleries preserve original photography. The optimized logo is a still frame from `public/roseace-logo.gif`.
- `src/app/globals.css` defines the navy and white palette, cobalt and red accents, rounded photography, Geist typography and responsive layouts. The menu collapses at 860 px and the phone carousel switches crops at 600 px.
- `src/components/seo.tsx`, `src/app/sitemap.ts` and `src/app/robots.ts` target the original domain. Set `SITE_URL` to the public origin before building if it changes. The page schema uses the canonical URL to link each page to the website, organisation and breadcrumbs. The partner directory also lists the six profile URLs.
- Before public launch, confirm partner claims, image approvals, contact details and external links with Roseace. Connect the forms to the chosen delivery service. Keep staging private.
