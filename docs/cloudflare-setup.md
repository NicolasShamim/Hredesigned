# Moving helicus.com to Cloudflare Pages

This guide moves the redesigned site to **Cloudflare Pages** (free plan), serves it on **helicus.com**,
keeps your **email and other DNS records working**, and lets the GitHub repository go **private**.

Plan about an hour of hands-on time, plus waiting for the nameserver change (usually under an hour, at most 24 hours).
The old WordPress site keeps running until step 5, so visitors see no gap.

## What the repository already contains

| File | Purpose |
| --- | --- |
| `_redirects` | Sends old WordPress URLs (e.g. `/drone-transport/`, `/about-us/`, `/feed/`, `/wp-admin/`) to the new pages with permanent (301) redirects. |
| `_headers` | Security headers and long browser caching for CSS, JS and images. |
| `sitemap.xml`, `robots.txt` | For search engines, using `https://helicus.com/...` addresses. |
| `404.html` | Branded "page not found" page (Cloudflare serves it automatically). |

Cloudflare Pages serves pages without `.html`: `helicus.com/drone-transport` shows `drone-transport.html`.
Links ending in `.html` are redirected automatically, so nothing breaks.

---

## Step 1 — Write down your current DNS records (5 min)

Log in where helicus.com's DNS is managed today (your domain registrar or web host) and **export or screenshot every DNS record**.
Pay special attention to the ones email depends on:

- **MX** records (where email is delivered)
- **TXT** records: SPF (`v=spf1 …`), DMARC (`_dmarc`), DKIM (names like `selector1._domainkey`, `google._domainkey`, `default._domainkey`), and domain verifications (Google, Microsoft, etc.)
- **CNAME** records such as `autodiscover`, `mail`, `webmail`, or any other subdomain you use

Keep this list open; you'll compare it in step 2.

## Step 2 — Add helicus.com to Cloudflare (10 min)

1. Create a free account at <https://dash.cloudflare.com/sign-up> (or log in).
2. Click **Add a domain**, enter `helicus.com`, choose **Free**.
3. Cloudflare scans and imports your existing DNS records. **Compare them with your list from step 1** and add anything missing.
   DKIM records are the ones most often missed: add them by hand with exactly the same name and value.
4. Check the **Proxy status** column:
   - Records for email (MX, and the `mail`/`autodiscover`/`webmail` CNAMEs or A records) must be **DNS only** (grey cloud).
   - Leave the `helicus.com` and `www` records pointing at the current WordPress host for now.
5. Continue. Cloudflare shows **two nameservers** (for example `ada.ns.cloudflare.com` and `bob.ns.cloudflare.com`).

## Step 3 — Switch nameservers at your registrar (5 min + waiting)

1. At the registrar where helicus.com is registered, find **Nameservers** for the domain.
2. Replace the current nameservers with the two from Cloudflare. If DNSSEC is enabled at the registrar, turn it off first (you can re-enable it later from Cloudflare).
3. Wait until Cloudflare emails you that **helicus.com is active** (Overview page shows *Active*).
4. **Test email**: send a message to and from an `@helicus.com` address. Because all records were copied, mail keeps flowing.
   If something fails, compare the DNS records again; nothing on the website has changed yet.

## Step 4 — Create the Cloudflare Pages project (10 min)

1. In Cloudflare, go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Connect GitHub and allow Cloudflare access to **NicolasShamim/Hredesigned** (choose *Only select repositories*).
3. Settings:
   - **Project name:** `helicus` (gives a test address like `helicus.pages.dev`)
   - **Production branch:** `main`
   - **Framework preset:** *None*
   - **Build command:** leave empty
   - **Build output directory:** `/`
4. Click **Save and Deploy**. When it finishes, open the `*.pages.dev` address and click through the site.

From now on, every push to `main` redeploys the site automatically within a minute.

## Step 5 — Put the site on helicus.com (5 min) — this is the switch

1. In the Pages project, open **Custom domains → Set up a custom domain**.
2. Add `helicus.com`. Cloudflare offers to replace the existing `helicus.com` record with one pointing to Pages: **confirm**.
3. Add `www.helicus.com` the same way.
4. Only the `helicus.com` and `www` records change. MX, TXT and all other records stay exactly as they are.
5. Within a few minutes (certificate issuance can take up to ~15 minutes) `https://helicus.com` shows the new site.

## Step 6 — HTTPS and www (5 min)

1. **SSL/TLS → Overview:** set encryption mode to **Full (strict)**.
2. **SSL/TLS → Edge Certificates:** turn on **Always Use HTTPS**.
3. Send `www` to the main address: **Rules → Redirect Rules → Create rule → template "Redirect from WWW to root"**
   (or custom: *Hostname equals* `www.helicus.com` → *Dynamic* `concat("https://helicus.com", http.request.uri.path)`, status **301**, *Preserve query string* on). Deploy.

## Step 7 — Check everything (10 min)

- [ ] `https://helicus.com` loads the new home page
- [ ] `https://www.helicus.com` redirects to `https://helicus.com`
- [ ] Old addresses redirect: `https://helicus.com/drone-transport/`, `/about-us/`, `/news/`, `/faq/`, `/contact/`, `/privacy-notice/`
- [ ] A random address such as `https://helicus.com/xyz` shows the branded 404 page
- [ ] Email to and from `@helicus.com` works
- [ ] Optional: in Google Search Console, submit `https://helicus.com/sitemap.xml`

## Step 8 — Make the repository private (2 min)

1. GitHub → **NicolasShamim/Hredesigned → Settings → General → Danger Zone → Change visibility → Private**.
2. Cloudflare keeps deploying: its GitHub app has access to the repository you selected in step 4.
3. GitHub Pages stops serving the old `nicolasshamim.github.io/Hredesigned/` preview (free accounts can't publish private repos), which is what you want.
   You can also remove it under **Settings → Pages**.

## Step 9 — Retire WordPress (after a few weeks)

When you're happy, cancel the old WordPress hosting. Before you do:

- Images and files that other sites (LinkedIn articles, press) link to at `helicus.com/wp-content/uploads/...` will stop loading. The new site doesn't depend on them: all its images are stored in the repository.
- Download a full backup of the WordPress site and media library first.

## Undo

If anything goes wrong after step 5, remove the custom domains from the Pages project and recreate the `helicus.com` and `www` records with the values from your step 1 list. The old site is back within minutes.
