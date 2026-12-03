# Mostafa Abdeen · Portfolio

Personal portfolio of **Mostafa Abdeen**, Performance Marketer (Google Ads & Meta Ads) and B2B Sales Manager based in Cairo, Egypt.

It is a static site built with plain HTML, CSS and JavaScript. It needs no build step, no backend, no database and no API keys, so it runs on GitHub Pages as-is.

When published from this repository, the site address is **https://mostafaaaabden53-droid.github.io/** (see "Deploy with GitHub Pages" below).

---

## Project structure

```
mostafaaaabden53-droid.github.io/
├── index.html                  # The page: hero, stats, about, case studies, experience, skills, contact
├── 404.html                    # "Page not found" page that GitHub Pages shows for broken links
├── site.webmanifest            # App name and icons for "Add to home screen"
├── .nojekyll                   # Tells GitHub Pages to serve files as-is (no Jekyll processing)
├── .gitignore
├── README.md
│
├── assets/
│   ├── images/
│   │   ├── meta-lead-generation-campaign-results.jpg   # Meta Ads Manager: 3,958 leads
│   │   ├── meta-messaging-campaign-results.jpg         # Meta Ads Manager: 429 conversations
│   │   ├── google-ads-search-summary.jpg               # Google Ads: 7.72% CTR summary
│   │   ├── google-ads-performance-chart.jpg            # Google Ads: Sep–Nov 2026 chart
│   │   └── og-cover.png                                # Preview image for LinkedIn/WhatsApp/X shares
│   ├── icons/
│   │   ├── favicon.svg, favicon-32.png                 # Browser tab icons
│   │   ├── apple-touch-icon.png                        # iPhone home-screen icon
│   │   └── icon-192.png, icon-512.png                  # Android / manifest icons
│   └── cv/
│       └── README.md                                   # Where to put a CV PDF (see "Adding your CV")
│
├── css/
│   ├── style.css               # Design tokens (colours, fonts), components, sections, light/dark themes
│   ├── animations.css          # Entrance, scroll-reveal and ambient motion (respects reduced motion)
│   └── responsive.css          # Breakpoints for laptop, tablet and phone
│
└── js/
    ├── navigation.js           # Sticky header, mobile menu, active link, smooth scrolling
    ├── animations.js           # Scroll reveal and the count-up statistics
    └── main.js                 # Light/dark toggle, screenshot viewer, copy-email button, footer year
```

The campaign screenshots used to be embedded in the old `index.html` as Base64 text (about 300 KB of HTML). They were extracted byte-for-byte into `assets/images/`, so their quality is unchanged and the page HTML is now small.

---

## Run it locally

**Option 1: open the file.** Double-click `index.html`. Everything works from the file system; only the web fonts need an internet connection (without it, a system font is used).

**Option 2: local web server (closest to GitHub Pages).** From the project folder, run one of:

```bash
# Python 3
python3 -m http.server 8000

# or Node.js
npx serve .
```

Then open http://localhost:8000.

---

## Upload to GitHub

### If the repository already exists (this one)

This repository is named `mostafaaaabden53-droid.github.io`, which is the special name GitHub uses for your **user site**. Merge the redesign into the default branch (usually `main`) and GitHub Pages will publish it from there.

### If you are starting from scratch

1. Sign in at https://github.com and click **New repository** (the **+** icon, top right).
2. For a user site, name it exactly `<your-username>.github.io`. Any other name also works, but the address becomes `https://<your-username>.github.io/<repository-name>/`.
3. Choose **Public**. GitHub Pages on a free plan needs a public repository.
4. Click **Create repository**.
5. Upload the files using one of these:
   - **In the browser:** on the new repository page click **uploading an existing file**, drag in *everything inside* the project folder (including the `assets`, `css` and `js` folders, `.nojekyll` and `.gitignore`), then click **Commit changes**. `index.html` must be at the top level of the repository, not inside a subfolder.
   - **With Git:**
     ```bash
     cd path/to/project-folder
     git init
     git add .
     git commit -m "Portfolio"
     git branch -M main
     git remote add origin https://github.com/<your-username>/<repository-name>.git
     git push -u origin main
     ```

> Tip: files whose names start with a dot (`.nojekyll`, `.gitignore`) are hidden by default on macOS (press `Cmd + Shift + .` in Finder to show them) and Windows. The site still works without them, but `.nojekyll` is recommended.

---

## Deploy with GitHub Pages

1. Open the repository on GitHub and go to **Settings → Pages** (left sidebar, under "Code and automation").
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose **`main`** and the folder **`/ (root)`**, then click **Save**.
4. Wait one to two minutes. The **Actions** tab shows a "pages build and deployment" run; when it turns green, the site is live.
5. Back in **Settings → Pages**, the address appears at the top ("Your site is live at …"). For this repository it is:
   **https://mostafaaaabden53-droid.github.io/**

If the page shows a 404 at first, wait a few minutes and refresh; the first deployment can take up to 10 minutes.

### Social preview links

`index.html` contains Open Graph tags (`og:url`, `og:image`, canonical link) pointing at `https://mostafaaaabden53-droid.github.io/`. If you publish under a different address (another repository name or a custom domain), search `index.html` for `mostafaaaabden53-droid.github.io` and replace it with your real address, so LinkedIn and WhatsApp previews show the correct image.

### Custom domain (optional)

In **Settings → Pages → Custom domain**, enter your domain, then add the DNS records GitHub shows you at your domain provider. Tick **Enforce HTTPS** once it becomes available.

---

## Update the portfolio later

| What to change | Where |
| --- | --- |
| Text, numbers, case studies, experience, skills | `index.html` (each section is marked with a comment such as `<!-- ============ Case studies ============ -->`) |
| Headline statistics (count-up) | `index.html`, `#stats` block. Change **both** the visible text and the `data-to` value (and the hidden `sr-only` text) |
| Colours, fonts, spacing | Variables at the top of `css/style.css` (`--accent`, `--bg`, …) |
| A new campaign screenshot | Put it in `assets/images/` with a descriptive name, copy one `<article class="case">` block and update the `src`, `width`, `height` and `alt` |
| Contact details | `index.html`, `#contact` section (and the `mailto:` / `tel:` links) |

Then publish the change:

- **In the browser:** open the file on GitHub, click the pencil icon, edit, and click **Commit changes**. To replace an image, use **Add file → Upload files**.
- **With Git:**
  ```bash
  git add .
  git commit -m "Update case studies"
  git push
  ```

GitHub Pages redeploys automatically after every push to the publishing branch, usually within a minute or two. If you do not see the change, do a hard refresh (`Ctrl + Shift + R`, or `Cmd + Shift + R` on Mac).

---

## Adding your CV

No CV file was provided, so the hero has no "Download CV" button yet. To add one:

1. Save your CV as `assets/cv/mostafa-abdeen-cv.pdf`.
2. In `index.html`, inside `<div class="hero-ctas">`, add after the "Contact me" link:
   ```html
   <a href="assets/cv/mostafa-abdeen-cv.pdf" class="btn btn-ghost btn-lg" download>Download CV</a>
   ```

---

## Technical notes

- **No dependencies.** Plain HTML5, CSS3 and vanilla JavaScript. The only external request is Google Fonts (Geist and Geist Mono). If it is blocked, the page falls back to system fonts.
- **Animated statistics.** The final numbers are written in the HTML, so they read correctly without JavaScript, for screen readers and for search engines. JavaScript counts up from zero once, when the statistics scroll into view, and replays only if the visitor navigates back to **Home**. Users with "reduce motion" switched on see the final numbers straight away.
- **Light/dark theme.** Dark by default. The toggle in the navigation bar switches theme, and the choice is remembered in the browser.
- **Accessibility.** Semantic landmarks, one `h1`, ordered headings, skip link, visible focus styles, keyboard-friendly mobile menu (Escape closes it), descriptive `alt` text on every screenshot, and a screenshot viewer built on the native `<dialog>` element.
- **Performance.** About 230 KB of images in total, all lazy-loaded with fixed dimensions (no layout shift), deferred scripts, and no frameworks.
- **Relative paths.** All local assets use relative paths, so the site works at a user-site address, a project-site address, or opened directly from disk.
