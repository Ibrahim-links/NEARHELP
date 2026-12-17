# Sitemap Mapping & Static Design Notes

This note maps all 14 implemented HTML pages of **NearHelp** to the approved project sitemap and records the static HTML/CSS design decisions made for submission.

## Page Mapping

| # | Original Sitemap Item | Final File Path | Notes |
| --- | --- | --- | --- |
| 1 | Home | `index.html` | Introduces NearHelp with a neighborhood hero photo, static starting-point navigator, five category photo cards, Twin Cities coverage diagram, and native `<details>` FAQ accordion. |
| 2 | Browse Services | `browse.html` | Displays all five service categories with photos, written area summaries, and links to each category page. |
| 3 | Search Results | `search.html` | Static directory index grouped by Islamabad sectors, Rawalpindi areas, and the Expressway/Bahria/DHA belt. |
| 4 | Home Repair | `categories/home-repair.html` | Distinct intro, service photo header, and three illustrative sample listings with explicit text areas covered. |
| 5 | Learning | `categories/learning.html` | Distinct intro, study photo header, and three illustrative tutoring/ICT sample listings. |
| 6 | Wellness | `categories/wellness.html` | Distinct intro with scope disclaimer, wellness photo header, and three illustrative sample listings. |
| 7 | Transport | `categories/transport.html` | Distinct intro for twin-city commuters, van photo header, and three illustrative route/delivery sample listings. |
| 8 | Personal Care | `categories/personal-care.html` | Distinct intro, tailoring photo header, and three illustrative home-care, tailoring, and grooming sample listings. |
| 9 | Provider Profile | `services/provider-profile.html` | Illustrative sample profile template showing visual slot, service description, text coverage, and contact placeholders. |
| 10 | List a Service | `list-service.html` | Explains the three-step provider route and links to guidelines, safety guidance, and contact help. |
| 11 | Listing Guidelines | `listing-guidelines.html` | Details the six items providers prepare: service name, category, description, area served, contact method, and relevant image. |
| 12 | About NearHelp | `about.html` | Explains purpose, intended visitors, Rawalpindi–Islamabad coverage table/diagram, and lists the three group members. |
| 13 | Contact & Help | `contact.html` | Provides self-help links and clearly labeled placeholder team contact details without a nonfunctional form. |
| 14 | Safety & Privacy | `safety-privacy.html` | Practical checklist for confirming service areas, asking upfront questions, and minimizing shared personal data. |

## Design & Technical Adaptations

- **HTML and CSS Only Across All Pages:** Because the brief wording ("HTML and CSS only other than home page") was ambiguous, all 14 pages—including `index.html`—were implemented using plain HTML and CSS with zero JavaScript. Even the mobile menu uses native HTML `<details>` and `<summary>`.
- **Honest Static Search & Contact Behavior:** Instead of adding a fake search bar or a form that appears to submit data without a backend, `search.html` uses anchor jump links by city area and category, and `contact.html` / `list-service.html` explain the static workflow with clear placeholders.
- **No Fabricated Provider Claims:** All listings are visibly labeled as illustrative samples with `[Placeholder]` phone/email fields and no star ratings or verification badges.
- **Offline-Safe Assets & Fonts:** Styling defines `'Poppins'` for headings and `'Inter'` for body copy with local system-font fallbacks so the site loads without external font CDNs. Local SVG diagrams/icons and six service/neighborhood JPG photographs in `assets/images/` provide visuals offline and on GitHub Pages.
