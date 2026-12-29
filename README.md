# Robros Industries — Website

Static marketing site and demo storefront for **Robros Industries**, a Coimbatore-based manufacturer of household cleaning products, pest-control products and traditional oils.

The site is built with plain **HTML, CSS and JavaScript** — no framework, no build step and no backend. The typeface is **Jost**, loaded from Google Fonts.

> **Demo notice:** accounts, role-based pricing, wishlist, checkout and order history are client-side demonstrations stored in `localStorage`. No payment is processed and no personal data leaves the browser.

---

## Pages

| Page | File | Contents |
| --- | --- | --- |
| Home | `index.html` | Hero, facts band, welcome section, Oil Division (5 oil cards, price-free), looping Product Showcase coverflow, Why Choose Us, contact reach band |
| Products | `products.html` | Blue-gradient banner, Oil Division, Household Division product grid, Product Showcase coverflow, Chemical/Pesticides section, catalogue CTA + footer |
| Catalogue | `catalogue.html` | Downloadable catalogue PDF and product overview |
| Contact | `contact.html` | Contact details and enquiry form |

All four pages share the same loading screen, grain overlay, top contact strip, sticky header, account/wishlist tools, mobile navigation drawer, back-to-top button and footer.

---

## Storefront features

- **Retail and wholesale accounts** — register or sign in as a Retail Customer or a Wholesale Distributor. Demo accounts can be filled with one click from the sign-in modal.
- **Role-aware pricing**
  - Guest: MRP, inclusive of GST.
  - Retail Customer: retail price (MRP incl. GST).
  - Wholesale Distributor: wholesale price, struck-through MRP, MOQ and "GST extra" note.
  - **Home page:** product cards deliberately show **no pricing**; Quick View and checkout still show the role-aware price.
- **Quick View** — opens from any product image/title and shows the product image, description, variant chips, price, quantity and Buy Now / Wishlist actions.
- **Wishlist** — toggle from cards or Quick View; the header heart shows the item count and opens a wishlist drawer. A guest wishlist is merged into the account wishlist on sign-in.
- **Buy Now checkout** — drawer checkout with variant, quantity, delivery details and order summary. Guests are prompted to sign in and returned to the pending checkout. Placing an order is a demo action only.
- **Order history** — signed-in users can view their demo orders from the account menu.
- **Product Showcase coverflow** — looping draggable carousel with arrows, dots, keyboard and reduced-motion support.
- **Mobile navigation** — slide-in drawer with backdrop scroll lock; the header collapses to a burger menu below 1024 px.

### Demo accounts

| Role | Name | Email | Password |
| --- | --- | --- | --- |
| Retail Customer | Ananya Rao | `retail@robros.demo` | `demo1234` |
| Wholesale Distributor | Karthik Subramanian | `wholesale@robros.demo` | `demo1234` |

The "Sign in Distributors" header link presets the wholesale role; the account button presets retail. Registered accounts and all other demo data exist only in the current browser.

### localStorage keys

| Key | Purpose |
| --- | --- |
| `robros_users_v1` | Registered/demo user records |
| `robros_session_v1` | Current signed-in user id |
| `robros_wishlist_guest_v1` | Wishlist before signing in |
| `robros_wishlist_user_<id>` | Wishlist per user |
| `robros_orders_user_<id>` | Demo orders per user |

To reset the demo, clear these keys in DevTools (Application → Local Storage) or run `localStorage.clear()` in the console.

---

## Design system

- **Palette:** pure white canvas, primary blue `#0074D3`, secondary text grey `#7F8C8D`, dark ink `#1A1A2E`, light borders `#E6E6E6`. No gold/kintsugi styling.
- **Texture:** film-grain SVG (`--texture-grain` in `css/variables.css`) applied through a fixed `.grain-overlay` plus page-level backgrounds.
- **Typography:** Jost (300–700); tokens for colour, type, spacing, radii and motion live in `css/variables.css`.
- **Products page (`body.p-products`):** white grain canvas with blue gradient bands only at the top and bottom. The gradient runs left-to-right `#1c60ff → #3c8aff` with grain over it on the top strip, page banner, mobile drawer and the shared CTA + footer band. Middle sections and the coverflow sit on white. Rules are at the end of `css/shop.css` under "Products page redesign".
- **Oil Division layout:** five cards in one straight row on desktop (≥1024 px), 3 + 2 centred below 1024 px, 2 + 2 + 1 centred at ≤700 px, and a single column at ≤560 px. Oil photos use 1:1 image boxes with `object-fit: contain`.

---

## Project structure

```text
Website/
├── index.html
├── products.html
├── catalogue.html
├── contact.html
├── README.md
├── .gitignore                   # excludes PSD/, local preview, OS files
├── .gitattributes               # LF text + binary asset rules
├── .nojekyll                    # tells GitHub Pages not to run Jekyll
├── .github/
│   └── workflows/
│       └── pages.yml            # auto-deploy to GitHub Pages on push
├── assets/
│   ├── logo.png
│   ├── robros-catalog.pdf       # downloadable catalogue
│   ├── robros-business-card.pdf
│   └── fonts/ icons/ images/     # images/ holds product photos, banners and the five Oil Division PNGs
├── css/
│   ├── variables.css            # design tokens, grain texture
│   ├── reset.css
│   ├── layout.css               # header, sections, footer, buttons
│   ├── components.css
│   ├── typography.css
│   ├── animations.css
│   ├── cursor.css
│   ├── responsive.css
│   ├── coverflow.css            # Product Showcase carousel
│   ├── loader.css               # loading screen
│   └── shop.css                 # storefront UI + products-page theme
├── js/
│   ├── catalog.js               # shared product catalogue data
│   ├── shop.js                  # accounts, pricing, wishlist, checkout
│   ├── coverflow.js             # looping coverflow
│   ├── loader.js                # loading screen animation
│   ├── navigation.js            # mobile menu / navigation
│   ├── slider.js                # hero slider
│   ├── animations.js            # scroll reveals
│   ├── cursor.js                # custom cursor
│   └── main.js                  # footer year, header scroll, misc init
├── Images/                      # unreferenced artwork and older image sources
└── PSD/                         # local-only design sources (ignored by git)
```

All images referenced by the pages live in `assets/images/`: product photos, the five Oil Division PNGs (`Deepam Oil.png`, `Castor Oil.png`, `Neem Oil.png`, `Punga Oil.png`, `Illupai Oil.png`), the homepage hero (`Homepage.png`) and the Oil Division banner (`Oil Product -GEMINI.png`). `Images/` and the older `assets/images/product-*.png` files remain as unreferenced source material. Check references before deleting anything.

`PSD/` holds about 876 MB of Photoshop sources (several files exceed GitHub's 100 MB per-file limit), so it is listed in `.gitignore` and stays local — it is not needed to serve the site. Keep those files backed up separately.

---

## Running locally

There is nothing to install or build.

**Option 1 — open directly:** open `index.html` in a modern browser.

**Option 2 — local static server (recommended):**

```powershell
cd "D:\My Works\ROBROS\Website"
npx serve .
# or, with Python installed:
python -m http.server 8000
```

Then open the URL printed by the server (for example `http://localhost:8000`).

An internet connection is needed for Google Fonts; the site falls back to system sans-serif fonts offline.

---

## Editing guide

### Catalogue data

`js/catalog.js` exposes `window.ROBROS_CATALOG`, a map of product id → product:

```js
'pooja-oil': {
  name: 'Pooja Oil (Deepam Oil)',
  category: 'Traditional Oils',
  image: 'assets/images/Deepam Oil.png',
  desc: 'A traditional oil for lighting diyas ...',
  moq: 12,
  variants: [
    { label: '500 ml', mrp: 180, wholesale: 150 },
    { label: '1 L', mrp: 330, wholesale: 275 },
    { label: '5 L', mrp: 1550, wholesale: 1290 }
  ]
}
```

- `mrp` and `wholesale` are indicative INR demo prices; `moq` is the wholesale minimum order quantity.
- Variants may include an optional `sub` field (for example fragrance) which is appended to the label.
- Prices and images used by Quick View, Wishlist, checkout and order history come from this file.
- The catalogue currently contains 22 products across Household, Chemical, Pest Control and Traditional Oils.

### Product cards

Product cards are static HTML in `index.html` and `products.html`; `js/shop.js` adds pricing, Buy Now and Wishlist blocks.

- Give the card `data-product="<catalog-id>"` and `data-shop-card`.
- Use `data-shop-view="<catalog-id>"` on the image/title buttons so Quick View opens.
- Oil cards use `.oil-item` markup, including the `.oil-item__sizes` text ("Available in ...").
- Household/chemical cards include `.sizes` chips and a `.count` line; these labels are maintained manually in HTML and are separate from the variants in `js/catalog.js` — update both if pack sizes change.

### Shared content

- **Header, nav, mobile drawer, footer** are duplicated in each HTML file. Update all four pages when contact details, links or nav items change.
- **Contact info / address:** `+91 98431 43215`, `robrosind@gmail.com`, 2E, Manoj Nagar, Veerakeralam, Coimbatore, Tamil Nadu 641007.
- **Catalogue PDF:** replace `assets/robros-catalog.pdf` (currently about 43 MB) and update links if the filename changes.

---

## Deployment

Upload the contents of this folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, cPanel, etc.). No server runtime or build command is required. Keep relative paths and folder-name casing intact.

### GitHub Pages

The repository is ready to publish:

- `.github/workflows/pages.yml` deploys the site automatically on every push to `main` (or from **Actions → Deploy website to GitHub Pages → Run workflow**).
- `.nojekyll` is included, so Pages serves the files as-is without Jekyll processing.
- `PSD/` and `_preview-mobile.html` are ignored and never uploaded.

**First publish** (with the [GitHub CLI](https://cli.github.com/) installed):

```powershell
cd "D:\My Works\ROBROS\Website"
gh auth login
gh repo create robros-website --public --source=. --remote=origin --push
```

Or create an empty repository on GitHub and push manually:

```powershell
git remote add origin https://github.com/<your-username>/robros-website.git
git push -u origin main
```

The live site will be at `https://<your-username>.github.io/robros-website/`. On a free GitHub plan the repository must be **public** for Pages to be available.

If the first workflow run fails at **Configure GitHub Pages**, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**, then re-run the workflow. Pushing later changes to `main` deploys them automatically.

Before sharing the live link, replace the placeholder Formspree endpoint in `contact.html` (see [Notes and limitations](#notes-and-limitations)).

---

## Notes and limitations

- **Demo only:** passwords are stored in `localStorage` in plain text and checkout does not process payments. Do not use real credentials or production customer data.
- **Contact form:** `contact.html` posts to the placeholder Formspree endpoint `https://formspree.io/f/your-form-id`; replace it with a real form endpoint (or wire up a backend) before expecting submissions to be delivered. The current `main.js` handler only logs the form data to the console and does not stop the default POST.
- **Catalog variants vs card labels:** pack-size chips on cards and "Available in ..." labels are static HTML, while Quick View uses `variants` from `js/catalog.js`. They currently differ for some products; align them manually when prices/sizes are finalised.
- **Fonts:** Google Fonts is loaded from a CDN, so the page needs internet access for the exact Jost rendering.
- **Reduced motion:** animation and transition reductions are handled via `prefers-reduced-motion` media queries in CSS.
- **Repository size:** the tracked site files total roughly 117 MB, mostly the 41 MB catalogue PDF and product images (largest file 41 MB). That is within GitHub's limits (100 MB per file, 1 GB recommended repository size); keep the ignored `PSD/` folder out of git history.
