# NearHelp — Rawalpindi & Islamabad Local Services Directory

NearHelp is a static HTML and CSS semester project website for **Applications of ICT** at the **Institute of Space Technology**. It helps residents, students, and families in Rawalpindi and Islamabad browse five service categories, check written area coverage, and review provider listing guidelines.

## Project Team

- Muhammad Ibrahim
- Muhammad Daniyal
- Ayesha Tanveer

## Live Website Links

- **GitHub Pages:** https://ibrahim-links.github.io/NEARHELP/
- **Vercel:** https://nearhelp-ruddy.vercel.app/

## Folder Structure

- `index.html` — Home page
- `browse.html` — Browse all five service categories
- `search.html` — Static directory index grouped by Islamabad and Rawalpindi areas
- `categories/` — `home-repair.html`, `learning.html`, `wellness.html`, `transport.html`, `personal-care.html`
- `services/provider-profile.html` — Illustrative sample provider profile layout
- `list-service.html` — Provider route and preparation steps
- `listing-guidelines.html` — Checklist of the six items providers should prepare
- `about.html` — Project purpose, Twin Cities coverage table, and team members
- `contact.html` — Help routes and placeholder contact details
- `safety-privacy.html` — Practical safety and privacy tips
- `assets/css/styles.css` — Shared stylesheet using the approved color palette and typography
- `assets/images/` — Local SVG icons/diagrams and six local service & neighborhood photographs
- `SITEMAP_MAPPING.md` — Mapping between the final pages and the original sitemap
- `CONTRIBUTION_RECORD.md` — Group contribution breakdown for the three members

## Opening the Website Locally

1. Download or extract `nearhelp-website.zip` (or open the project folder).
2. Double-click `index.html` (or right-click and choose **Open With** in Chrome, Edge, or Firefox).
3. All navigation links, category pages, stylesheets, and local images use relative paths, so the site works directly from a local folder without a web server or build step.

## Publishing with GitHub Pages

1. Create a new public GitHub repository (for example, `nearhelp`).
2. Upload the static website files so `index.html` sits at the root of the repository (alongside `browse.html`, `search.html`, `categories/`, `services/`, `assets/`, etc.). Do not nest them inside an extra subfolder unless you point GitHub Pages to that subfolder.
3. Open **Settings → Pages** in your GitHub repository.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select branch `main` and folder `/ (root)`, and click **Save**.
5. Wait 1–2 minutes and open the generated `https://<username>.github.io/<repository>/` URL to verify all pages and relative links.
