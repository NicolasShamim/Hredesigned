# Page-by-page guide: rebuilding the redesign by hand in WordPress

This guide describes, in words, how to rebuild each page of the redesign yourself in the current WordPress site (Elementor). No plugin and no code to paste: you build each section with normal Elementor containers and widgets, so you see and control every step. Compare with the live preview while you work: https://nicolasshamim.github.io/Hredesigned/

Start with the **style kit** (section 0) once, because every page uses it. Then do the pages in any order; News comes first because you asked for it.

---

## 0. Style kit (set once, used on every page)

Set these in **Elementor → Site Settings**, so every widget picks them up automatically.

**Global colours**

| Name | Hex | Where |
| --- | --- | --- |
| Ink | `#0A0E1A` | Headings, dark sections, footer, the main button |
| Navy | `#202C5D` | Brand colour: closing "call to action" band at the bottom of each page, hover colour of titles |
| Cyan | `#1BB0CE` | Small accents only: section numbers, small dots, link underlines. Never as a large background |
| Paper | `#F3F3F0` | Background of every second section (warm off-white) |
| White | `#FFFFFF` | Default background |
| Graphite | `#4D5463` | Body text on white and paper |
| Steel | `#9AA1AD` | Body text on dark backgrounds, dates, captions |
| Line | `#0A0E1A` at 10% opacity | Thin divider lines and card borders |

**Global fonts** (both free Google Fonts, available in Elementor)

| Role | Font | Weight | Size (desktop → mobile) | Line height | Letter spacing |
| --- | --- | --- | --- | --- | --- |
| Page title (H1) | Manrope | 300 (Light) | 110px → 52px | 1.0 (em, never px) | −4% (about −4px) |
| Section title (H2) | Manrope | 300 | 60px → 36px | 1.05 (em, never px) | −3% (about −2px) |
| Card title (H3) | Manrope | 400 | 24px → 20px | 1.25 | −1.5% |
| Intro text ("lead") | Manrope | 300 | 24px → 20px | 1.5 | −1% |
| Body text | Inter | 400 | 17px | 1.65 (em, never px) | 0 |
| Small label ("eyebrow") | Inter | 500, UPPERCASE | 12px | 1.2 | +16% |
| Buttons and menu | Inter | 500 | 14px | 1 | +2% |

**Safe values for the current site (Phlox: Appearance → Customize → Typography).** The sizes in the table above are for the full redesign layout. On the current pages, which are only 1024px wide, use these instead, and always type line height **without "px"** (choose "em" or leave the unit empty). A line height of "1.2px" makes every line sit on top of the next one.

| Setting | Font | Size desktop / mobile | Weight | Line height | Letter spacing | Colour |
| --- | --- | --- | --- | --- | --- | --- |
| Body typography | Inter | 17px / 17px | 400 | 1.65 (em) | 0 | `#4D5463` |
| Heading H1 | Manrope | 64px / 40px | 300 | 1.05 (em) | −1px | `#0A0E1A` |
| Heading H2 | Manrope | 44px / 30px | 300 | 1.1 (em) | −0.5px | `#0A0E1A` |
| Heading H3 | Manrope | 24px / 20px | 400 | 1.25 (em) | 0 | `#0A0E1A` |

Light, large headings are what make the design feel premium. Keep headings short and allow a line break where the preview has one (for example "Follow the / journey.").

**Layout**

- Content width: **1440px** maximum, with **56px** side padding on desktop and **20px** on mobile.
- Section padding: **160px** top and bottom on desktop, **80px** on mobile. Smaller "strip" sections: half of that.
- Alternate backgrounds: White → Paper → White → Ink (dark) … so each section is clearly separate without lines.
- Most sections use a **12-column idea**: a narrow left column (about a quarter) with the small label, and a wide right column with the title and text.

**Shapes**

- Buttons: pill shape (radius 999px), height 52px, padding 0 24px, with a small arrow (→) after the text. Dark button = Ink background with white text; on dark sections use a White button with Ink text.
- Images: corner radius **4px**. Cards and boxes: **14px**. No drop shadows; use a 1px Line border instead.
- Small label above every section title: a short 28px line, then the number in cyan, then the label (for example "— 01 · THE DRONE CARGO PORT").

**Motion (optional, Elementor → Motion Effects)**

- Use "Fade In Up" entrance animation on titles and text, duration "Slow", no bounce.
- Images: a subtle zoom on hover (scale 1.04) on cards.
- Keep it calm: one animation per element, nothing that loops.

**Header and footer** (Phlox header builder or Elementor header template)

- Header: logo left; menu centre: **Home · Solutions (drop-down) · About · News · FAQ**; a white pill **Contact →** button right. Transparent on top of the dark home hero, white with blur once you scroll. Height about 76px.
- Solutions drop-down in two groups: "For end-users" (Drone transport, Integrated logistics) and "For operators" (Authorisations, Operator tools).
- Footer: Ink background, logo and one line about Helicus on the left, then columns for Solutions, Company, Headquarters (address) and Helicus BVBA (company details), and a bottom row with © year, Privacy notice and LinkedIn. Text in Steel, links in white.

---

## 1. News page

**Goal:** a calm newsroom: one big "latest" story, then a tidy grid of cards, then a compact list of older items, then a "follow us" band.

**Best structure in WordPress:** make every news item a **Post** (Posts → Add New) instead of typing them into the page. Then the page fills itself and new items appear automatically.

- For each post: **Title**, **Publish date** (you can set past dates), **Featured image** (landscape, at least 1200px wide), **Excerpt** (one or two sentences, optional), and a **Category** if you want filters (for example "Flights", "Partnerships", "Events"). If the story lives on LinkedIn, put the LinkedIn link in the post text or use it as the card link (Elementor's Loop Grid can link to a custom field).
- Then on the News page use **Elementor's Loop Grid** or **Posts** widget (Elementor Pro), or Phlox's "Recent Posts" grid widget, to show the posts.

**Sections, top to bottom**

1. **Page title section** (White background, 160px padding top, 80px bottom)
   - Small breadcrumb line: "HOME / NEWS" in the eyebrow style (12px uppercase, Graphite).
   - Two columns. Left: eyebrow "— NEWSROOM" and the H1 **"News."** (Manrope Light, 110px, Ink, with the full stop). Right, aligned to the bottom: one intro sentence in the lead style, Graphite. For example "Flights, firsts, standards and the people behind them."
2. **Featured story** (White, no top padding)
   - Two columns: image left, about 60% wide, landscape 16:9, radius 4px, with a small white "LATEST" tag in its top-left corner. Text right, aligned to the bottom: location and date in the eyebrow style ("ANTWERP · 12 OCT 2026"), the title as an H2 at about 38px, and a text link "Read on LinkedIn ↗".
   - In a Posts widget: show only 1 post (the newest).
3. **Recent stories** (White, 160px padding)
   - Header row: "Recent stories" (H2, 38px) left with a small grey "46 stories" under it; year filter "pills" on the right (All · 2026 · 2025 · 2024). Use the Loop Grid's taxonomy filter, or simply link the pills to the year archives (helicus.com/2026/ and so on). A 1px Line under this row, then 48px space.
   - Grid of cards: **3 columns** on desktop, 2 on tablet, 1 on mobile, gap 56px horizontally and 64px vertically. Skip the first post (offset 1), because it is already featured.
   - Each card, top to bottom: image in **4:3**, radius 4px; a small row with the location left and the date right (12px uppercase, Graphite); the title (Manrope 400, 24px, Ink, max 3 lines); optionally one line of excerpt (14px, Graphite). No box, no border, no shadow around the card: the image and text are enough. Hover: image zooms slightly, title turns Navy.
4. **Archive 2018 to 2023** (Paper background)
   - Left quarter: eyebrow "— ARCHIVE" and H2 "2018 — 2023". Right three quarters: a simple list, one row per item: date (12px, Graphite, fixed width about 130px), title (Manrope, 18px), and a small ↗ arrow at the end. A 1px Line between rows, 20px padding per row. No images. Use a Posts widget in "list" style filtered to those years, or a plain Icon List.
5. **Call to action band** (Navy background, white text)
   - Left: eyebrow "STAY UPDATED" (white at 70%), H2 "Follow the / journey." (white, Manrope Light, about 90px), one line of lead text (white at 75%). Right: a white pill button "Follow Helicus on LinkedIn →".
   - Optional: large thin circles as a background graphic (the redesign uses an outline "orbit" drawing at very low opacity).

**Single post page** (what you see when you click a post that isn't a LinkedIn link)

- Same page title section, but the breadcrumb is "HOME / NEWS / title", then location and date, then the post title as H1 at about 90px, and the excerpt as the intro.
- The featured image full width (16:9) under it.
- The text in a narrow column of about **700px**, centred, 17px Inter, line height 1.7, subheadings in Manrope 400.
- At the bottom: "All news →" link, then a Paper section "More news" with 3 cards, then the same Navy band.
- In Phlox or Elementor Pro you set this once as the **Single Post template**.

---

## 2. Home

1. **Hero** (full screen photo of the DCP, Ink overlay at 45 to 55% so text is readable): eyebrow "— DCP · HELICUS DRONE CARGO PORT", H1 "Drone logistics, / grounded in / automation." in white, one lead sentence, a white button "Discover the DCP →" and an outline button "Our solutions →". At the bottom of the hero, a row of **four service links** separated by a thin white line: 01 Drone transport, 02 Integrated logistics, 03 Authorisations, 04 Operator tools; each with a tiny cyan label ("FOR END-USERS" or "FOR OPERATORS"), the name with an arrow, and one grey line of description.
2. **Statement** (White): eyebrow "00 · HELICUS" left; right a very large paragraph (Manrope Light, about 48px) where the first sentence is Ink and the second part is Graphite. A text link "About Helicus →" under it.
3. **The Drone Cargo Port** (Paper): eyebrow "01", H2 "The ground station / that automates the drone.", intro text, a big image, then six small features in a 3 × 2 grid, each with a number, a short title and one line. Button "Discover the DCP →".
4. **Full-width photo strip** (Ink), one wide image with a slow parallax if you like.
5. **One integrated stack** (Ink, white text): eyebrow "02", H2 "One integrated stack. For those who ship, and those who fly.", then the four solutions as large image cards in two groups (end-users and operators).
6. **Air, ground and building** (White): eyebrow "03", H2 plus a simple step-by-step flow of how cargo moves (drone → DCP → building).
7. **Ten years of firsts** (Ink): eyebrow "04", a horizontal timeline of milestones (year in cyan, one-line description).
8. **From the field** (White): eyebrow "05", the three latest news cards (same card style as the News page) with a "All news →" link.
9. **Call to action band** (Navy): "Let's move your / cargo by air." with a white "Contact us →" button.

## 3. Drone Cargo Port

1. **Title section** (Ink, with the DCP render or photo): eyebrow "DCP", H1 "Drone / Cargo Port.", intro, and a large image.
2. **What it does** (White): eyebrow "01", H2 "It automates the entire / logistics of drone transport.", then six features in a 3 × 2 grid with numbers.
3. **Designed for the people who don't fly** (Paper): eyebrow "02", text left, image right, three short points.
4. **Every payload at the right priority** (White): eyebrow "03", a short explanation with a simple list or diagram.
5. **Where it is placed** (Ink): eyebrow "04", image with short captions (hospital roof, port, site).
6. **Different mission, different payload** (White): eyebrow "05", the payload family image and short text.
7. **The DCP in one page** (Paper): eyebrow "06", a two-column fact sheet using only the facts already published on the current site, plus a button.
8. **Photo row** (White): four images side by side (build, field, arrival, launch).
9. **From thesis to hospital roof** (Ink): eyebrow "07", a timeline.
10. **Call to action** (Navy): "Put a DCP / on your site."

## 4. Drone transport

1. **Hero** (full-width photo, Ink overlay): eyebrow "01", H1 "Faster than / anything on / the ground."
2. **Short strip** (White, half padding): three quick links to the sections below (Healthcare, Maritime, Custom route).
3. **Healthcare** (White): eyebrow "HEALTHCARE", H2 "Every minute counts. We waste none.", text and image side by side.
4. **Strip** (Ink, half padding): one line "Medical cargo needs transport" with the cargo types as small pills.
5. **Maritime** (White): same layout, image on the other side: "Where roads end, we take off."
6. **Strip** (Ink): "Cargo needs transport" with pills.
7. **Custom route** (White): H2 "Custom solutions, / on demand." and three numbered steps in a row: "Tell us your route", "We design the operation", "Your cargo flies".
8. **Call to action** (Navy): "Enable your / routes by drone."

Tip: alternate image left and image right between Healthcare, Maritime and Custom route.

## 5. Integrated logistics

1. **Title section** (Ink): eyebrow "02", H1 "Automated / integrated / logistics.", and three short columns naming the parts (DCP, adapted payloads, pneumatic tube system).
2. **Drone Cargo Port** (Paper): eyebrow "DRONE CARGO PORT · GROUND AUTOMATION", H2 "The hub between / air and ground.", text, image, button to the DCP page.
3. **Adapted payloads** (White): "Different mission. / Different payload." with image.
4. **Pneumatic tube system** (Ink): "The last metres, automated too." with image.
5. **Call to action** (Navy): "Build your / logistics network."

## 6. Authorisations

1. **Title section** (Ink): eyebrow "03", H1 "Let us do / the worrying. / You do the flying."
2. **Our approach** (White): one large statement paragraph, Manrope Light about 40px.
3. **The problems** (Ink): H2 "Regulation shouldn't / keep you grounded." and three cards with a 1px light border, 14px radius.
4. **The solutions** (White): H2 "Before, during / and after every mission." and three columns.
5. **Call to action** (Navy): "Stop building. / Start flying."
6. **Legal notice** (White, half padding, small text).

## 7. Operator tools

1. **Title section** (Ink): eyebrow "04", H1 "Command & Control / Center, built / for operators.", with the C2C screen image.
2. **The platform** (White): "One normalised system. Every mission." with image.
3. **The components** (Paper): "What's inside / the C2C?" and three cards.
4. **Awareness**, **Air clearance**, **Ground clearance**: three Ink sections in a row, each with its eyebrow, a short H2 ("See & be seen…", "Green light to fly.", "Full ground control.") and one image. Alternate image left and right.
5. **Call to action** (Navy): "Ready to run your / operations on the C2C?"

## 8. About us

1. **Title section** (White): eyebrow "ABOUT HELICUS", H1 "Aviation meets / healthcare.", intro right.
2. **Wide photo** of the control centre with a small caption ("ANTWERP · Helicus Command & Control centre").
3. **Our story** (White): eyebrow "01", H2 "Launched in 2016 to bring drone-based medical transport to healthcare.", two paragraphs.
4. **How we work** (Paper): eyebrow "02", "An ecosystem, / not a single product." and three cards.
5. **The core team** (White): eyebrow "03", a grid of 4 columns with portrait photos (3:4, same crop and same black-and-white or colour treatment for everyone), name and role under each. Clicking a person opens a pop-up with the longer bio (Elementor Pro Popup, or simply a short bio under each photo).
6. **Careers** (Ink): "Launch your career at Helicus." with a photo and a white button.

## 9. FAQ

1. **Title section** (White): eyebrow "FAQ · DRONE TRANSPORT", H1 "Questions, / answered."
2. Three groups: **General**, **Safety**, **Privacy**. Each group: left quarter has the group name (H2, 38px) and a small count ("14 questions"); right three quarters has an **Accordion** widget.
3. Accordion style: no boxes, only a 1px Line between questions; question in Manrope 400, 20px; a thin "+" icon on the right that turns into "−"; answer in 17px Graphite with 24px padding below.

## 10. Contact

1. **Title section** (White): eyebrow "CONTACT", H1 "Let's talk about / your operation."
2. **Four blocks** in a row, separated by thin Line borders (no shadows): **Email & phone** (info@helicus.com, with a dark pill button "Email us →"), **Headquarters** (the Antwerp address), **Helicus BVBA** (company details), **Follow** (LinkedIn).
3. **Wide photo** under it, full content width, radius 4px.

## 11. Privacy notice

- Title section (White): eyebrow "LEGAL", H1 "Privacy notice."
- Below: a narrow text column (about 700px) for readability, with a small "CONTENTS" list on the left that links to each heading (sticky while scrolling, if your theme allows).
- Headings in Manrope 400, 28px; text in Inter 17px, line height 1.7.

---

## Order of work that keeps the site consistent

1. Style kit (colours, fonts, layout, button style) in Site Settings.
2. Header and footer.
3. News (posts, list page, single post template).
4. Home, then the four solution pages, then About, FAQ, Contact, Privacy.
5. Check every page on a phone: the two-column sections should stack, headings should not be bigger than the screen, and buttons should be full width or comfortably tappable.
