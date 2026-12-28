# AEIC 2027 conference website

Plain static HTML, CSS and JavaScript. No build step, no server code,
so it runs on any free static host (GitHub Pages, Netlify, Cloudflare
Pages).

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page |
| `accommodation.html` ... `code-of-conduct.html` | Attendance pages |
| `important-dates.html` ... `field-trips.html` | Programme pages |
| `workshops.html`, `townhall.html` | Top-level pages |
| `committee.html`, `volunteer.html` | Organizers pages |
| `register.html` | Register page (links out to LilRegie) |
| `sponsors.html` | Sponsors and sponsorship packages |
| `assets/js/site.js` | Shared header, menu, footer and settings |
| `assets/css/style.css` | All styling and the colour palette |
| `assets/img/` | Banner, logo, favicon |
| `assets/img/sponsors/` | Sponsor logos |

## Switching pages on

Unfinished pages stay in the repository but are hidden from the menu,
the footer and the home page. To switch one on, set its `ready` flag
to `true` in the `NAV` list in `assets/js/site.js`. To show the
Register buttons, set `SITE.registrationOpen` to `true`.

## Customise before launch

1. **LilRegie link**: in `assets/js/site.js`, set
   `SITE.registerUrl` to your LilRegie event URL (must start with
   `https://`). Every Register button uses it.
2. **Contact email**: in `assets/js/site.js`, set `SITE.email`.
3. **Page content**: each page has a "Placeholder content" note.
   Replace the text in the matching `.html` file and delete the
   `<p class="note">` line.
4. **Menu**: add, rename or remove pages in the `NAV` list in
   `assets/js/site.js`. Create the matching `.html` file by copying
   an existing page.
5. **Colours**: the palette is at the top of `assets/css/style.css`
   (`--navy`, `--green`, `--blue`, `--teal`).
6. **Sponsors**: logos and tiers are in `sponsors.html` and in the
   "Our sponsors" section of `index.html`. Add logo files to
   `assets/img/sponsors/`.

## Publish on GitHub Pages (recommended)

1. Create a GitHub repository and upload everything in this folder.
2. Settings > Pages > Source: "Deploy from a branch", branch `main`,
   folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/` with HTTPS.
4. Optional: add a custom domain under Settings > Pages and tick
   "Enforce HTTPS".

Payments never touch this site: the Register button opens LilRegie's
own HTTPS pages in a new tab.
