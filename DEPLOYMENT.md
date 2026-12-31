# Couple Color website — deployment notes (no terminal needed)

The site is a static Astro site. Hosting services build it with `npm run build` and publish the `dist` folder. The configured domain is **couplecolor.com**.

## Before going live
- Reserve couplecolor.com.
- The contact email is set in one place: `CONTACT_EMAIL` in `src/contact-email.ts`. It controls where contact form inquiries go and the email displayed in the footer, on Contact, and on Terms and Privacy. Change it there to switch to a custom-domain address later, and activate that new address with FormSubmit.
- Replace the remaining placeholder: the personal bio on About. Review Terms and Privacy too.
- After the site is live on couplecolor.com, send one test message through the contact form. FormSubmit sends a one-time activation email to that address; open it and confirm. Subsequent messages are then delivered. Don't rely on the form until this activation is done.

## GitHub + Cloudflare Pages

1. Get the site into GitHub.
   - Easiest: have the assistant create or push to a GitHub repository named, for example, `couple-color`.
   - Or unzip `web-design-site.zip`, go to https://github.com/new, create a private repository, click **uploading an existing file**, and upload the contents of the unzipped folder (the files inside `web-design-site`, not `node_modules` or `dist`).
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**. Connect GitHub, allow access to the repository, and choose `couple-color`.
3. Use these build settings:
   - **Production branch:** `main`
   - **Framework preset:** **Astro**
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. The `.node-version` file in the repository sets **Node.js 22**. No Node.js environment variable is normally needed. If Cloudflare still uses a different version, add the environment variable `NODE_VERSION` = `22`.
5. Click **Save and Deploy**. The first deploy gives a temporary `*.pages.dev` address.
6. In the project, open **Custom domains → Set up a custom domain**, enter **couplecolor.com**, and follow the prompts. Add **www.couplecolor.com** too if you want both addresses to work.
   - If couplecolor.com is managed in Cloudflare, Cloudflare adds the DNS record automatically.
   - If it was registered elsewhere, Cloudflare asks you to move the domain's nameservers to Cloudflare for the root domain, or to add the DNS record it shows. Wait for the domain to show **Active**; HTTPS is set up automatically.
7. After that, every change pushed to the `main` branch on GitHub automatically rebuilds and publishes the site.

`public/_headers` is copied into the published site and gives Cloudflare Pages basic security headers and long-term caching for the files in `/_astro/*`.

## Alternative: GitHub + Vercel

Vercel can import the same GitHub repository at https://vercel.com/new. It detects Astro automatically; use build command `npm run build` and output directory `dist`. Choose one host for the custom domain.

## Adding a weekly article

Add one Markdown file to `src/data/post/`. The file name becomes the article URL, for example `src/data/post/my-new-article.md` is published at `/my-new-article`.

Frontmatter format:

    ---
    publishDate: 2027-01-05T00:00:00Z
    author: Couple Color
    title: Your Article Title
    excerpt: One or two sentences summarizing the article (used in the Articles list and search results).
    category: Website Care
    tags:
      - website maintenance
      - small business
    draft: false
    ---

    Your article text goes here, in Markdown.

- Optional fields: `image` (cover image URL), `imageAlt`, `updateDate`.
- Set `draft: true` to keep an article hidden until it is ready.
- Wrap any title or excerpt that contains a colon or starts with a quote in single quotes, and double any apostrophe inside single quotes (for example `'Here''s'`).
- Commit the file to GitHub and the site redeploys with the new article on `/articles`.
