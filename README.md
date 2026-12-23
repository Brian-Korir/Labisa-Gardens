# Labisa Gardens — Events Venue Website

A five-page static marketing site for **Labisa Gardens**, a lush outdoor garden events venue along the **Eastern Bypass Road towards Ruai, Nairobi, Kenya**.

Built with plain HTML, CSS and vanilla JavaScript — no build step, no framework, no dependencies beyond Google Fonts. Everything (images, styles, scripts, icons) is self-hosted in this folder.

---

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero with rating, welcome/introduction, stats, four services preview, Kenyan inspiration mosaic, planning process, testimonial slider, "Events hosted at the gardens" strip (links to signature events), call-to-action band. |
| `services.html` | Services & packages — four signature services (`#weddings`, `#celebrations`, `#corporate`, `#festivals`), three packages with pricing on request and a general inquiries panel (`#packages`), add-ons (`#add-ons`), FAQ accordion (`#faq`), CTA band. |
| `gallery.html` | 26-image filterable inspiration gallery (All / Weddings / Celebrations / Corporate / Festivals & live / Floral & décor) with keyboard-accessible lightbox (`?filter=` deep links), followed by the **Signature events** section (`#signature-events`) listing publicly documented events hosted at Labisa Gardens. |
| `about.html` | Story, stats, four values, timeline, "About Labisa" brand card (monogram placeholder, no portrait), team roles, CTA band. |
| `contact.html` | Inquiry form (validation, success panel, prefill via `?service=` / `?package=`), contact details, office hours, "what happens next", socials and a Google Maps embed of the venue. |

Shared files:

```
events/
├── index.html, services.html, gallery.html, about.html, contact.html
├── favicon.svg
├── assets/
│   ├── css/style.css     (single stylesheet — design tokens, layout, responsive, reduced motion)
│   └── js/main.js        (all behaviour, no dependencies)
└── images/               (27 local JPG photos — licensed Kenyan images, illustrative, see "Image credits")
```

---

## How to preview

The site is plain static files, so it works from any web server.

**With XAMPP (already installed at `C:\xampp74`):**

1. Start **Apache** from the XAMPP Control Panel (or make sure it is running on port 80).
2. Open <http://localhost/events/> in your browser.

**Or with PHP's built-in server (no Apache needed):**

```powershell
C:\xampp74\php\php.exe -S 127.0.0.1:8123 -t C:\xampp74\htdocs\events
```

Then open <http://127.0.0.1:8123/>.

> Opening `index.html` directly via `file://` also works, but serving over HTTP is recommended so relative paths, the map embed and fonts behave consistently.

---

## Features & behaviour (`assets/js/main.js`)

- **Footer year** injected automatically (`.js-year`).
- **Sticky header** that switches to a solid state on scroll; **back-to-top** button.
- **Mobile navigation** toggle with `aria-expanded` and outside-click / Escape close.
- **Scroll reveals** via `IntersectionObserver` (elements marked `.reveal`); hidden-by-default reveal styles only apply when JavaScript is present (`html.js`), so content is always visible without JS.
- **Animated stat counters** (`.stat__num [data-count]`, supports `data-decimals`).
- **Testimonial slider** — auto-advances every 7 s, pauses on hover, focus, tab hidden and for `prefers-reduced-motion`; prev/next buttons and dots.
- **FAQ accordion** on `services.html` with proper `aria-expanded` / `aria-controls`.
- **Gallery filter** — buttons with `aria-pressed`, live count (`#galleryCount`), empty-state message (`#galleryEmpty`), deep-link support via `?filter=`.
- **Lightbox** (`#lightbox`) — opens from any gallery item, preloads neighbours, closes on backdrop / Escape, ← → arrow keys navigate, Tab is trapped inside the dialog, focus returns to the triggering tile, and page scroll is locked while open.
- **Contact form** (`#inquiryForm`) — client-side validation for first name, email, phone (optional but validated if filled), event type, event date (optional), guests (optional), message and consent. Friendly error messages, `aria-invalid`, error summary notice (`#formNotice`), and a success panel (`#formSuccess`) that greets the visitor by first name and can be reset (`#formReset`). Submissions are sent via **Web3Forms** (`https://api.web3forms.com/submit`) using the hidden `access_key` in `contact.html` (currently linked to `boyelkorir@gmail.com` for the demo — replace the key when the client provides her preferred inbox). If sending fails, the form stays visible, the button is re-enabled, and a direct-call/email fallback notice is shown.
- **Form prefill** — links such as `contact.html?service=wedding` preselect the event type and show a notice; `contact.html?package=signature` prefills the message. Supported values:
  - `?service=`: `wedding`, `celebration`, `corporate`, `festivals`, `floral` (plus plural aliases)
  - `?package=`: `intimate`, `signature`, `full`
- **Footer newsletter** — email validation and confirmation note (`#newsletterNote`).

> **Inquiry email is live via Web3Forms.** The inquiry form sends real submissions through Web3Forms to the inbox tied to its access key. The footer newsletter remains front-end only — it shows a confirmation state but does not store or send anything; connect it to a form service before relying on it.

### Accessibility & motion

- Skip link, landmark elements, visible focus styles, labelled controls, `aria-current` on the active nav item.
- Lightbox is a modal dialog (`role="dialog"`, `aria-modal="true"`) with keyboard trap and focus return.
- `prefers-reduced-motion: reduce` disables reveals, smooth scrolling, counter animation and slider autoplay.
- Layout tested at 1440 px desktop and 390 px mobile with no horizontal overflow.

---

## What is real about Labisa Gardens vs. what must be replaced

The site was rebuilt for the real venue **Labisa Gardens**, but only a limited amount of information could be confirmed from public listings. **Treat everything below as needing sign-off before the site goes live.**

### Grounded in public listings (verify once more before launch)

- Name: **Labisa Gardens**.
- Location: **Eastern Bypass Road, towards Ruai, Nairobi, Kenya** (Park Gardens / Maili Saba side of the Eastern Bypass; MyWedding.co.ke lists a Plus code of `PXXP+6P8`).
- Type: an outdoor **garden events venue** that has hosted weddings, corporate team-building days, church services/conventions, cultural festivals and live concerts (e.g. Kamba Experience, Zebstrong Festival).
- **4.2★ from 73 reviews** on MyWedding.co.ke — used in the home hero and stats (a third-party listing elsewhere shows 80 reviews, so re-check which count/rating to display).
- **About the company:** No individual founder or personal details are displayed on the site, per the client's privacy request — the site refers only to **Labisa Gardens** and its team.

### Events publicly listed as hosted at Labisa Gardens

These are drawn from public listings, ticketing pages and social posts. The five **marked ★** are featured on the site (the "Events hosted at the gardens" strip on `index.html` and the **Signature events** section `#signature-events` on `gallery.html`); details should still be confirmed with the client, and they can be unhidden easily if needed.

- ★ **Kamba Experience – Unity Edition** (24 October 2026) — Kamba cultural festival hosted by Nicholas Kioko with StarTimes Kenya as media partner; featured the Kitikymu Sisters, Vuusyaa Ungu and other performers; tickets from KSh 1,000 (VIP/VVIP tables up to KSh 30,000). Sources: Little Events ticketing (`apps.little.africa`), StarTimes Kenya social posts, Lilian Muli / Kenyans Living It article.
- ★ **Kithaitho Festival 2026** (12 September 2026) — Christian festival celebrating Kamba faith, gospel music and culture, open to everyone; worship led by Minister John Kay (Evangelist John Kay). Sources: `allevents.in`, `happeningnext.com`, Facebook event promo.
- ★ **Zebstrong 2026 Festival** (Facebook event lists Friday 13 November 2026, 8:00 AM–4:00 PM; some promo posts mention 27 November — the site shows "November 2026" to stay safe) — Zebstrong Kenya youth sports, culture and music festival at Labisa Garden, Ruai. Sources: `allevents.in`, Facebook event / Zebstrong Kenya posts.
- ★ **Sherise Program team-building day** (Yomosco) — corporate/non-profit team-building day at Labisa Garden; no public date, so the site shows no date. Source: `yomosco.org`.
- ★ **Ordination ceremony of Bishop-Elect Jacob Njuguna** (New Covenant in Jesus Christ Church – NCJCC) — cited by Ndindi Nyoro as held at Labisa Gardens along the Eastern Bypass; no public date. Source: Ndindi Nyoro social post via `tweetindex.com`.
- **People's Party of Kenya rally** — listed at Labisa Gardens, Ruai (Kasarani), 10:00 AM. Source: `ppk.co.ke`. **Not displayed on the site** — it is a political-party event and not a good fit for a venue marketing page by default; add it to `#signature-events` only if the client asks.
- **Corporate team-building venue option** — listed by Masai Africa Safaris among one-day Nairobi team-building venues (no specific date). Source: `masaiafricasafaris.co.ke`. This is a venue listing, not a specific event, so it is not in the events list; the corporate/team-building service copy already covers it.

### Placeholders — replace with the venue's real details

| Item | Placeholder used on the site | Where |
| --- | --- | --- |
| Phone | **`0112838313`** — digits supplied by the client; shown unspaced exactly as provided (`tel:+254112838313` drops the leading 0 for Kenya's +254 country code) | Footer, CTA bands on `index.html`, `services.html`, `contact.html`, form hint |
| WhatsApp | `https://wa.me/254112838313` (derived from the supplied phone number — confirm this number is on WhatsApp before launch) | Footer, contact page socials |
| Email | `hello@labisagardens.co.ke` | Footer, CTA band on `index.html`, contact page, form hint |
| Social profiles | Generic `https://www.instagram.com/` and `https://www.facebook.com/` | Footer, contact page |
| Office hours | Mon–Fri 8:00–17:00, Sat 9:00–17:00, Sun event days only, public holidays by appointment | `contact.html` |
| "Reply within two business days", "25% deposit reserves your date", deposit/cancellation terms in the FAQ | Sample policies | `index.html`, `services.html`, `contact.html` |
| Package & add-on contents | Package names and included features are sample copy. **No prices are shown on the site** — pricing is shared personally on request via the inquiry form | `services.html`, `contact.html` |
| "Six garden spaces", "300+ events hosted" | Sample figures | `index.html`, `about.html` |
| Space names | The Gazebo Lawn, The Pavilion Lawn, The Terrace, Festival grounds / Main Stage | `services.html`, `contact.html` |
| About Labisa card | Generic **Labisa Gardens** brand card — no individual founder details are shown, per the client's privacy request. The card on `about.html` uses an **"L" monogram** (no portrait) — replace it with a venue photo if desired. The bio wording is sample copy. | `about.html` |
| Team / roles | The earlier sample team members (Amina Hassan, Faith Njeri, Brian Otieno) and their stock portraits have been **removed**. `about.html` now has a generic "Who looks after your day" roles list (Events &amp; hosting, Grounds &amp; gardens, Client care &amp; suppliers) — confirm real names/roles with the client if they want profiles. | `about.html` |
| Timeline | 2016 / 2019 / 2023 / 2026 chapters | `about.html` |
| Testimonials | "Wanjiru & Brian K.", "Achieng' O.", "Daniel Okafor" and their quotes | `index.html` |
| "Events hosted at the gardens" strip | Kamba Experience, Kithaitho Festival, Zebstrong Festival, Sherise Program Team Building, NCJCC Ordination — real publicly listed events, but confirm the client is happy to name them and check details before launch | `index.html`, `gallery.html#signature-events` |
| Gallery / hero / section photos | **Licensed Kenyan photographs** (Wikimedia Commons — see "Image credits"). They are **illustrative inspiration, not photos of Labisa Gardens events**; all captions/alt text describe what the photo shows and the gallery is framed as a moodboard. Replace with the venue's own photography when supplied. | All pages, `images/` |
| Map embed | `https://www.google.com/maps?q=Labisa%20Gardens%2C%20Eastern%20Bypass%2C%20Ruai%2C%20Nairobi&output=embed` — the pin resolves to Labisa Gardens on the Eastern Bypass; swap in an official Google Business Profile embed if one exists | `contact.html` |

Search for `112838313`, `0112838313`, `hello@labisagardens.co.ke`, `wa.me`, `instagram.com`, `facebook.com` across the HTML files to find every contact placeholder quickly. A few media-attribution links for the photographs live under "Image credits" below.

---

## Editing the site

- **Styles:** design tokens (colours, fonts, spacing, radii) live at the top of `assets/css/style.css` under `:root` — ivory, charcoal, walnut, blush, rose and sage, with *Cormorant Garamond* for display type and *Jost* for body/UI text.
- **Background images:** section backgrounds use inline `style="background-image:url('images/…')"` on the section itself. Do **not** move these `url()`s into a CSS custom property, because relative URLs inside CSS resolve relative to the stylesheet (causing 404s). Keep the existing inline pattern.
- **Gallery:** each tile is a `<button class="gallery-item">` with `data-cat` (must match a filter value: `weddings`, `celebrations`, `corporate`, `festivals`, `floral`), `data-category` and `data-title` (shown in the lightbox caption), `data-full` (image opened in the lightbox) and `data-alt`. Add or remove tiles and update the static count text in `#galleryCount` ("Showing N of N moments") — JS recalculates it on filter changes.
- **Stats:** `<span data-count="4.2" data-decimals="1">4.2</span>` — `data-decimals` handles decimal values.
- **Icons:** each page carries its own inline SVG sprite (only the symbols that page uses). Add a `<symbol id="i-…">` to a page's sprite and reference it with `<use href="#i-…"/>`.
- **Adding a page:** copy the head, header and footer from an existing page, set `aria-current="page"` on the right nav link, and pick the needed sprite symbols.

---

## Image credits

All 27 photographs in `images/` are **real photographs taken in Kenya**, licensed from [Wikimedia Commons](https://commons.wikimedia.org/). They are **illustrative inspiration photos — they do not show events at Labisa Gardens**, and the site copy frames the gallery/moodboard that way. Replace them with the venue's own photos when supplied, or keep them under the licenses below with attribution.

| Site file | Wikimedia Commons file (source) | Author | License |
| --- | --- | --- | --- |
| `garden-gazebo.jpg` | [IMAGES-1312.jpg](https://commons.wikimedia.org/wiki/File:IMAGES-1312.jpg) | Antony Trivet | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `ceremony-aisle.jpg` | [IMAGES-1310.jpg](https://commons.wikimedia.org/wiki/File:IMAGES-1310.jpg) | Antony Trivet | CC BY-SA 4.0 |
| `white-chairs-lawn.jpg` | [IMAGES-1311.jpg](https://commons.wikimedia.org/wiki/File:IMAGES-1311.jpg) | Antony Trivet | CC BY-SA 4.0 |
| `marquee-reception.jpg` | [IMAGES-1313.jpg](https://commons.wikimedia.org/wiki/File:IMAGES-1313.jpg) | Antony Trivet | CC BY-SA 4.0 |
| `wedding-rings.jpg` | [IMAGES-1901 12.jpg](https://commons.wikimedia.org/wiki/File:IMAGES-1901_12.jpg) | Antony Trivet | CC BY-SA 4.0 |
| `mrandmrs-chairs.jpg` | [IMAGES-1251 02.jpg](https://commons.wikimedia.org/wiki/File:IMAGES-1251_02.jpg) | Antony Trivet | CC BY-SA 4.0 |
| `marquee-dinner.jpg` | [IMAGES-2151 11.jpg](https://commons.wikimedia.org/wiki/File:IMAGES-2151_11.jpg) | Antony Trivet | CC BY-SA 4.0 |
| `peacock-chair-detail.jpg` | [IMAGES-1251 05.jpg](https://commons.wikimedia.org/wiki/File:IMAGES-1251_05.jpg) | Antony Trivet | CC BY-SA 4.0 |
| `wedding-party-lawn.jpg` | [Wedding Ceremony in Kenya.jpg](https://commons.wikimedia.org/wiki/File:Wedding_Ceremony_in_Kenya.jpg) | Blexfino | CC BY-SA 4.0 |
| `traditional-wedding.jpg` | [Kenya traditional wedding.jpg](https://commons.wikimedia.org/wiki/File:Kenya_traditional_wedding.jpg) | Azekhoria benjamin | CC BY-SA 4.0 |
| `canopies-red-carpet.jpg` | [A Kenya (16).jpg](https://commons.wikimedia.org/wiki/File:A_Kenya_(16).jpg) | Olashxs | CC BY-SA 4.0 |
| `canopy-flowers-aisle.jpg` | [A Kenya (34).jpg](https://commons.wikimedia.org/wiki/File:A_Kenya_(34).jpg) | Olashxs | CC BY-SA 4.0 |
| `garden-canopies.jpg` | [A Kenya (17).jpg](https://commons.wikimedia.org/wiki/File:A_Kenya_(17).jpg) | Olashxs | CC BY-SA 4.0 |
| `ruracio-celebration.jpg` | [Kikuyu Ruracio.jpg](https://commons.wikimedia.org/wiki/File:Kikuyu_Ruracio.jpg) | David Chitonje | CC BY-SA 4.0 |
| `mijikenda-blessing.jpg` | [Mijikenda Wedding Blessing Ceremony.jpg](https://commons.wikimedia.org/wiki/File:Mijikenda_Wedding_Blessing_Ceremony.jpg) | Victor.ngonzo | CC BY-SA 4.0 |
| `dowry-cake.jpg` | [Ceremonial Cake at a Kenyan Dowry Celebration.jpg](https://commons.wikimedia.org/wiki/File:Ceremonial_Cake_at_a_Kenyan_Dowry_Celebration.jpg) | Tish Madesh | CC BY-SA 4.0 |
| `team-building-blocks.jpg` | [Team-Building Group Photo - Wikimedia Kenya Usergroup.jpg](https://commons.wikimedia.org/wiki/File:Team-Building_Group_Photo_-_Wikimedia_Kenya_Usergroup.jpg) | Lebu Ayiga | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `team-building-huddle.jpg` | [Team-Building activity - Wikimedia Kenya Usergroup.jpg](https://commons.wikimedia.org/wiki/File:Team-Building_activity_-_Wikimedia_Kenya_Usergroup.jpg) | Lebu Ayiga | CC0 |
| `carnival-crowd.jpg` | [Isambo Beach Carnival at Che's bay.jpg](https://commons.wikimedia.org/wiki/File:Isambo_Beach_Carnival_at_Che%27s_bay.jpg) | Donald Agwenge | CC BY-SA 4.0 |
| `kikuyu-dancers.jpg` | [Traditional Kikuyu Dancers on stage.jpg](https://commons.wikimedia.org/wiki/File:Traditional_Kikuyu_Dancers_on_stage.jpg) | Isiyekala | CC BY-SA 4.0 |
| `kikuyu-dancers-singing.jpg` | [Traditional Kikuyu Dancers singing.jpg](https://commons.wikimedia.org/wiki/File:Traditional_Kikuyu_Dancers_singing.jpg) | Isiyekala | CC BY-SA 4.0 |
| `hand-tied-flowers.jpg` | [Colourful flowers hand held.jpg](https://commons.wikimedia.org/wiki/File:Colourful_flowers_hand_held.jpg) | David Mugalla | CC BY-SA 4.0 |
| `florist-nairobi.jpg` | [The flower man in Nairobi.jpg](https://commons.wikimedia.org/wiki/File:The_flower_man_in_Nairobi.jpg) | Kristinabudiati | CC BY-SA 4.0 |
| `flame-lily.jpg` | [Gloriosa Superba African flame Lilly.jpg](https://commons.wikimedia.org/wiki/File:Gloriosa_Superba_African_flame_Lilly.jpg) | CowieJemma | CC BY-SA 4.0 |
| `garden-bungalow.jpg` | [Brackenhurst Garden near Nairobi, Kenya (52552712677).jpg](https://commons.wikimedia.org/wiki/File:Brackenhurst_Garden_near_Nairobi,_Kenya_(52552712677).jpg) | Ninara | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| `pink-lilies.jpg` | [Beauty pink.jpg](https://commons.wikimedia.org/wiki/File:Beauty_pink.jpg) | Catherine | CC BY-SA 4.0 |
| `red-blooms.jpg` | [Brackenhurst Garden near Nairobi, Kenya (52553742993).jpg](https://commons.wikimedia.org/wiki/File:Brackenhurst_Garden_near_Nairobi,_Kenya_(52553742993).jpg) | Ninara | CC BY 2.0 |

**Attribution notes (CC BY / CC BY-SA):** the files were downsized from the originals / Commons thumbnails and renamed; on-page CSS crops them to fit tiles and adds subtle filters/overlays. CC BY-SA 4.0 requires attribution and share-alike for adapted images, so if the site goes live with these photos, add a visible "Image credits" line/link (e.g. in the footer or on the gallery page) naming the photographers and licenses above — or swap the set for the venue's own photography. CC0 images (Lebu Ayiga's team-building photos) need no attribution.

Fonts are served from Google Fonts (*Cormorant Garamond*, *Jost*) and require an internet connection; the site falls back to system serif/sans-serif fonts when offline.

---

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Uses CSS Grid, custom properties, `clamp()`, `IntersectionObserver`, and inline SVG `<use>`; older browsers degrade gracefully (content remains readable and navigable without JavaScript).
# Labisa-Gardens
