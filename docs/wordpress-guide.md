# Putting the redesign on the live WordPress site

This guide moves the redesigned pages onto the existing WordPress install at helicus.com, page by page, without touching DNS, email or hosting. The old pages keep working until you switch each one over, and every step can be undone.

Everything you need is in the [`wordpress/`](../wordpress) folder of this repository:

| File | What it is |
| --- | --- |
| [`wordpress/helicus-redesign.zip`](../wordpress/helicus-redesign.zip) | A small WordPress plugin. It adds a page template called **Helicus Redesign** with the new header, footer, styles, animations and images. |
| [`wordpress/page-content/*.html`](../wordpress/page-content) | The content of each page, ready to paste into a **Custom HTML** block. |

How it works: a page that uses the **Helicus Redesign** template is drawn entirely by the plugin (new header, the pasted content, new footer). The theme (Phlox) and Elementor are switched off for that page only, so their styles cannot clash with the new design. Pages that keep their old template look exactly as they do today.

The plugin was tested on a clean WordPress install with all 11 pages, on desktop and mobile, with no errors in the browser console.

---

## Before you start

1. **Take a backup.** Use your host's backup tool or a plugin such as UpdraftPlus. If your host offers a **staging** copy of the site, do steps 1 to 6 there first, check it, then repeat on the live site.
2. **Use an Administrator account.** The page content contains SVG icons and pop-up dialogs. WordPress only keeps those for users with the `unfiltered_html` capability, which Administrators have on a normal (single-site) install. An Editor account would silently strip parts of the HTML.
3. WordPress must run at the root of the domain (`https://helicus.com/`, not `https://helicus.com/wp/`). That is the case today. If it ever changes, see "Moving to a sub-folder" at the end.

## Step 1. Install the plugin

1. Download [`helicus-redesign.zip`](../wordpress/helicus-redesign.zip) from GitHub (open it and press **Download raw file**).
2. In WordPress go to **Plugins → Add New Plugin → Upload Plugin**, choose the zip, press **Install Now**, then **Activate**.

Nothing on the site changes yet. The plugin only acts on pages that use its template.

## Step 2. Check the page addresses

The new navigation links to these addresses. Each one needs a WordPress page with exactly this slug (**Page → Settings → URL / Permalink**):

| Page | Address (slug) | Content file |
| --- | --- | --- |
| Home | `/` (the static front page) | `home.html` |
| Drone Cargo Port | `/drone-cargo-port/` (new page) | `drone-cargo-port.html` |
| Drone transport | `/drone-transport/` | `drone-transport.html` |
| Integrated logistics | `/integrated-logistics/` | `integrated-logistics.html` |
| Authorisations | `/authorisations/` | `authorisations.html` |
| Operator tools | `/operator-tools/` | `operator-tools.html` |
| About us | `/about-us/` | `about-us.html` |
| News | `/news/` | `news.html` |
| FAQ | `/faq/` | `faq.html` |
| Contact | `/contact/` | `contact.html` |
| Privacy notice | `/privacy-notice/` | `privacy-notice.html` |

If an existing page uses a different slug (for example `/about/`), either change its slug or add a redirect with a plugin such as Redirection, so old links still work. Make sure **Settings → Permalinks** is set to **Post name**.

## Step 3. Switch one page over (start with a quiet one, such as FAQ)

The safest way is to make a **new draft page** so the old Elementor page stays untouched until you are happy:

1. **Pages → Add New Page.** Give it the same title as the old page.
2. In the right sidebar, open **Page → Template** and choose **Helicus Redesign**.
3. Click the **+** in the editor, search for **Custom HTML**, and add that block.
4. Open the matching file from [`wordpress/page-content`](../wordpress/page-content) on GitHub, press **Copy raw file**, and paste everything into the Custom HTML block.
5. Press **Preview**. You should see the new design with the new header and footer.
6. When it looks right: rename the old page's slug (for example to `faq-old`) and set it to **Draft**, then give the new page the real slug (`faq`) and **Publish**.

If WordPress opens the page in Elementor instead of the block editor, click **Back to WordPress Editor** first. Do not edit these pages with Elementor: it would replace the Custom HTML block.

Repeat for every page in the table. For the Drone Cargo Port page there is no old page, so just create it with the slug `drone-cargo-port`.

## Step 4. Set the home page

1. Create the Home page the same way (template **Helicus Redesign**, paste `home.html`).
2. Go to **Settings → Reading**, choose **A static page**, and set **Homepage** to this new page.

## Step 5. Titles, descriptions and caching

1. Page titles and meta descriptions come from WordPress (or your SEO plugin, such as Yoast or Rank Math). The original texts are in the `<title>` and `<meta name="description">` of each page in the repository root (`index.html`, `faq.html` and so on). Copy them into the SEO plugin's fields for each page.
2. If a caching or optimisation plugin is active (WP Rocket, LiteSpeed Cache, Autoptimize, Cloudflare), **purge all caches** after switching pages. If a page looks unstyled, turn off "combine CSS/JS" for that page or exclude `helicus-redesign` from optimisation.

## Step 6. Check

Open every page on a phone and on a computer and check:

- the menu, the Solutions drop-down and the mobile menu open and link to the right pages;
- the images load (they are inside the plugin, under `/wp-content/plugins/helicus-redesign/assets/images/`);
- the FAQ questions open, and the team bios on About us open in a pop-up;
- the Contact page buttons open an email to the right address.

---

## Day-to-day editing

**Changing text.** Open the page, click the Custom HTML block, and edit the text between the tags. Use the block's **Preview** tab to check before you save. Keep the tags themselves (`<h2 ...>`, `<p>`, `</div>`) as they are.

**Changing an image.** Two options:

- *Same file name:* upload a new image over the old one in `wp-content/plugins/helicus-redesign/assets/images/` (via your host's file manager or SFTP). Keep the same name and roughly the same proportions. The image list in the project (`image-list.md`) says which file is used where.
- *Media Library:* upload the image to **Media → Add New**, copy its **File URL**, and in the Custom HTML block replace the old `src="/wp-content/plugins/helicus-redesign/assets/images/..."` with that URL. Also remove the `data-fallback="..."` attribute next to it.

**Adding a news item.** The News page is plain HTML. In the page's Custom HTML block, copy one `<a class="news-card" ...>...</a>` block, paste it at the top of the grid, and change the link, image, date and title.

**Header and footer.** These live in the plugin (`partials/header.html` and `partials/footer.html`). Edit them via SFTP or ask a developer; changes apply to every redesigned page at once.

**Contact form.** The redesign uses email links, so no form plugin is needed. If you prefer a form, install one (for example WPForms or Contact Form 7), and paste its shortcode in a **Shortcode** block below the Custom HTML block on the Contact page.

**Plugin updates.** When the design changes in this repository, a new `helicus-redesign.zip` is built. Upload it via **Plugins → Add New Plugin → Upload Plugin**; WordPress offers to **Replace current with uploaded**. Images you replaced inside the plugin folder will be overwritten by that, so prefer the Media Library route for new images.

## Undo

- **One page:** set its template back to **Default template** (or re-publish the old Elementor page under the original slug).
- **Everything:** deactivate the plugin under **Plugins**. All pages that used the template fall back to the theme's default template, and you can restore the old pages from draft or from your backup.

## Notes for a developer

- The plugin dequeues every stylesheet except its own (and the admin bar) on its template, plus scripts loaded from the theme folder, emoji scripts, global styles, block-theme font faces and the Customizer's Additional CSS (so the quick-wins CSS for the old pages can stay in place during the switch). Other pages are untouched.
- Assets are referenced as `/wp-content/plugins/helicus-redesign/assets/...` in the page content. **Moving to a sub-folder:** if WordPress ever runs under a sub-path, search and replace `/wp-content/plugins/helicus-redesign/` and the internal links (`href="/..."`) in the content files.
- The files in `wordpress/` are generated from the same source as the static site, so both always match. The static version in the repository root is still the reference for Cloudflare Pages (see [`cloudflare-setup.md`](cloudflare-setup.md)); you only need one of the two routes.
