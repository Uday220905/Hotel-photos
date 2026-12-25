# Hotel Hill Top Forest Palace — Hotel Photo Catalogue Website

A refined, mobile-first, static photo catalogue designed for hotel staff to share room and property photographs directly with guests via WhatsApp.

## Pages & Direct URLs

| URL | Purpose |
| --- | --- |
| `/` | Redirects to `/rooms` |
| `/rooms` | Main page: hotel brand, cover photo, welcome heading, 4 room category cards, and Property Gallery preview |
| `/standard` | Standard Room photo gallery only |
| `/premium` | Premium Room photo gallery only |
| `/deluxe` | Deluxe Room photo gallery only |
| `/family` | Family Room photo gallery only |
| `/property` | Complete hotel property photo gallery |

Every category page includes:
- Full-screen swipeable lightbox viewer (keyboard arrows, touch swipe, click-to-zoom, thumbnail strip)
- One-tap **Share on WhatsApp** button with pre-filled message & direct URL
- **Copy Link** button with confirmation toast
- Dedicated Open Graph metadata (`og:title`, `og:description`, `og:image`) for rich WhatsApp link previews
- Zero login, registration, booking, or payment clutter

---

## How to Replace Photographs (No Code Editing Needed)

All photographs are organized into 5 clearly separated folders inside `photos/`:

```text
photos/
  standard/   -> Standard Room photographs
  premium/    -> Premium Room photographs
  deluxe/     -> Deluxe Room photographs
  family/     -> Family Room photographs
  property/   -> Hotel property photographs (first image is the main cover photo)
```

### Option A: Replace Existing Files
1. Delete or overwrite the placeholder images inside any folder above.
2. Keep the same filenames (e.g., `01-bedroom.jpg`, `02-bathroom.jpg`) to avoid any extra step.

### Option B: Add, Remove, or Rename Photos Freely
1. Drop your `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` photos into the matching folder.
2. Name files in display order (e.g., `01-bedroom.jpg`, `02-balcony.jpg`, `03-bathroom.jpg`) — filenames automatically become clean captions (e.g., `02-balcony.jpg` displays as **"Balcony"**).
3. On Windows, double-click **`Update-Photos.bat`** to automatically rebuild `photos/manifest.js`.
4. Re-upload or redeploy the folder to publish your updated gallery.

---

## How to Customize Hotel Name, Logo, or Descriptions

- **Hotel logo:** Replace `assets/logo.svg` (or update `logoPath` in `site.config.js`).
- **Hotel name, tagline, room descriptions & highlights:** Edit only `site.config.js`.

---

## Deployment (Free HTTPS & Clean URLs)

This site uses pure static HTML, CSS, and JavaScript — no build tools required. Routing rules for clean URLs (`/rooms`, `/standard`, `/premium`, `/deluxe`, `/family`, `/property`) are pre-configured in:
- `netlify.toml` and `_redirects` (Netlify / Cloudflare Pages)
- `vercel.json` (Vercel)

### Fastest Way to Publish (Netlify Drop)
1. Visit https://app.netlify.com/drop
2. Drag and drop the entire `hotel-photo-catalogue` folder onto the page.
3. Wait a few seconds — you will receive a public HTTPS link (e.g. `https://your-hotel.netlify.app`).
4. Share any category link directly on WhatsApp:
   - `https://your-hotel.netlify.app/rooms`
   - `https://your-hotel.netlify.app/standard`
   - `https://your-hotel.netlify.app/premium`
   - `https://your-hotel.netlify.app/deluxe`
   - `https://your-hotel.netlify.app/family`
   - `https://your-hotel.netlify.app/property`

> **Tip for WhatsApp Thumbnail Previews:** After deploying to your final domain, replace the relative `og:image` paths (e.g. `/photos/standard/01-bedroom.jpg`) in each HTML file with your full HTTPS URL (e.g. `https://your-hotel.netlify.app/photos/standard/01-bedroom.jpg`) so WhatsApp always renders the rich room photo preview card.
