# Making the current helicus.com look more elevated (quick wins)

These are small changes for the **current** WordPress site (Phlox Pro theme with Elementor). None of them changes text or layout structure; together they give the site the calmer, more premium feel of the redesign. Most take a few minutes each in **Elementor → Site Settings**, and the rest is one block of CSS.

What makes the current site feel less premium today, based on its live styles:

- Headings are bold Lato at 40px with a line height of 40px, so they look heavy and cramped.
- Body text has a line height smaller than its font size in places (around 31px text on 24px lines), which makes paragraphs hard to read.
- Content is squeezed into a 1024px column, with little space between sections.
- Edges are inconsistent: 3px buttons next to 12px cards and square images.
- Navy and cyan are used for large areas, which makes them compete with each other.

## 1. Colour codes

Set these as **Global Colors** in **Elementor → Site Settings → Global Colors** (the first four replace the existing Primary, Secondary, Text and Accent; add the others as custom colors).

| Name | Hex | Use it for |
| --- | --- | --- |
| Primary | `#202C5D` | Brand navy: logo, primary buttons, a few dark sections |
| Secondary | `#0A0E1A` | Ink: headings, footer, hero overlays |
| Text | `#4D5463` | All body text (softer than black) |
| Accent | `#1BB0CE` | Cyan: small accents only (links, small labels, icons), never large backgrounds |
| Paper | `#F3F3F0` | Warm off-white for every second section, instead of grey or navy blocks |
| Muted | `#9AA1AD` | Captions, dates, footnotes |
| Line | `#0A0E1A` at 10% opacity | Hairline borders between items instead of shadows |

The rule of thumb: mostly white and paper, ink for text, navy for the one main button per screen, and cyan as a small highlight.

## 2. Typography

In **Elementor → Site Settings → Global Fonts**:

| Role | Font | Weight | Size | Line height | Letter spacing |
| --- | --- | --- | --- | --- | --- |
| Primary (headings) | Manrope | 300 (Light) | H1 56–72px, H2 40–48px | 1.1 | −0.02em |
| Secondary (subheadings) | Manrope | 400 | 22–28px | 1.2 | −0.01em |
| Text | Inter | 400 | 17px | 1.65 | 0 |
| Accent (buttons, menu, labels) | Inter | 500 | 14–15px | 1.2 | 0 (small uppercase labels: 0.12em) |

Light, large headings with tight spacing are the single biggest change: they are what makes the reference sites you liked feel premium.

## 3. Spacing and margins

- **Content width:** **Site Settings → Layout → Content Width** from 1024px to **1240px**.
- **Section padding:** at least **96px** top and bottom on desktop (128px for important sections), **64px** on mobile. Use the same value everywhere so the rhythm is regular.
- **Text width:** keep paragraphs to about **640px** wide (set a max width on text widgets) so lines are easy to read.
- **Gaps:** 24px between cards, 32–48px between a heading and the content below it.

## 4. Edges and borders

Pick one system and use it everywhere:

| Element | Radius |
| --- | --- |
| Buttons | Fully rounded (pill), padding 14px × 28px |
| Cards and boxes | 14px |
| Images | 6px (or 0 for full-width photos) |
| Form fields | 8px |

Replace drop shadows with a 1px hairline border (`rgba(10,14,26,0.10)`). Shadows make a site look dated; hairlines look precise.

## 5. Small details that add up

- **Header:** make it slimmer (around 72px) and, when it sticks on scroll, use a white background at 82% opacity with a blur, plus a hairline at the bottom.
- **Buttons:** one solid navy button per screen; other buttons as outlines or text links with an arrow (→).
- **Small labels above headings** (for example "DRONE TRANSPORT" in 12px uppercase cyan with wide letter spacing) give sections a clear, editorial structure.
- **Photos:** use fewer, larger photos, and the same overlay (ink at 40–55%) whenever text sits on a photo.
- **Footer:** ink background (`#0A0E1A`), muted grey text, white links.

## 6. The fast route: paste-ready CSS

If you don't want to change settings one by one, [`current-site-additional.css`](current-site-additional.css) does most of the above in one go:

1. Open **Appearance → Customize → Additional CSS** (in Phlox this is also under **Appearance → Customize**).
2. Paste the whole file. The preview on the right updates straight away, so you can check every page before pressing **Publish**.
3. To undo, delete the block and publish again.

It changes fonts, heading sizes, line heights, content width, section spacing, button shape, image and card radii, link style, the sticky header and the footer colour. Colours you set on individual Elementor widgets still win, so white headings on photos stay white. The selectors were written against the live site's theme and Elementor classes; the sticky-header and footer rules depend on the Phlox header settings, so check those two parts in the preview in particular.

If you plan to move to the redesign soon (see [`wordpress-guide.md`](wordpress-guide.md)), this CSS is a good stop-gap: it brings the old pages closer to the new look while you switch them over one by one. The redesign plugin automatically ignores this CSS on pages that use the new template, so the two don't clash; remove it once every page has been switched.
