# Amira Hussein — portfolio site

One page: `index.html`, `styles.css`, `script.js`, `og.png`. No build step, no frameworks, no external requests. Open `index.html` in a browser and it works.

## Before you publish — three things to fill in

**1. Repository links.** Each project card has a link slot that is hidden until you fill it. In `index.html`, find the line

```html
<!-- REPOSITORY LINK: paste the URL into href and delete the word hidden. -->
<p class="repo"><a href="#" hidden>Repository on GitHub</a></p>
```

Replace `href="#"` with the repository URL and delete the word `hidden`. Do that for each project you have a public repo for. If you leave a slot empty, no link is shown, so nothing looks broken.

**2. The Guru99 Bank card is a draft.** Its text is in square brackets and marked in yellow on the page. Fill in your test plan, your test case count, the defects you logged and the numbers in the outcome strip, then delete the `tag` span that says "In progress" and the `project-draft` class from that `<article>`. If you would rather publish without it for now, delete the whole `<article class="project project-draft">` block — it is marked with a comment above it.

**3. The sharing card.** `og.png` is the image that shows up when the link is pasted into LinkedIn or WhatsApp. The two `og:url` and `og:image` tags in `<head>` need the full address of your site once it is live, for example `https://amirahussein156.github.io/portfolio/` and `.../og.png`.

## The documents on the Guru99 card

The PDFs and spreadsheets sit in `artefacts/` and are linked from the third project card. GitHub Pages serves them as normal downloads, so keep the folder next to `index.html`:

- `guru99-login-test-cases.pdf`, Login_TC1 to Login_TC7, 9 pages
- `guru99-new-customer-test-cases.pdf`, NC_TC1 to NC_TC27 with the V2 retest column, 44 pages
- `guru99-test-cases-remaining-modules.pdf` and `.xlsx`, 80 cases across the other eleven modules
- `guru99-bug-reports.pdf` and `.xlsx`, Gug_001 to Gug_005 in the report template
- `guru99-execution-summary.pdf` and `.xlsx`, cases, pass and fail by module, defects by severity, retest outcome

The .xlsx files are the working copies; the PDFs are what a reader opens. If you rename a file, change its `href` in `index.html` to match. To add another document, copy it into `artefacts/` and add one `<li>` in the Documents list.

The card's numbers come from these files: 114 cases across thirteen modules, five defects, one retest on the second build. If you run the remaining cases and record results, update the execution summary and the numbers on the card together.

## Publish on GitHub Pages

1. Create a repository, for example `portfolio`, on GitHub.
2. Upload the contents of this folder to the root of the repository — `index.html` must be at the top level, not inside a subfolder, and `artefacts/` must come with it.
3. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. Wait a minute or two. The site appears at `https://<your-username>.github.io/<repository>/`.

If you name the repository `<your-username>.github.io`, the site is served at the root of that domain instead.

From the command line, the same thing:

```bash
cd portfolio-site
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

## Editing the text

Everything is in `index.html`, in the order it appears on the page: hero, the three project cards, skills, contact. Each project card is one `<article class="project">` block with the same four parts — the problem, what you did, the outcome, the defects — so a new project is a copy of that block.

The numbers on the page (18 tests, 64 assertions, 52–58 seconds) come from the runs in the two projects. If you re-run a suite and the numbers change, change them here too; a number on a portfolio that no longer matches the repo is the first thing a reviewer checks.

## Design notes

- Mobile first: one column, readable at 320 px, with the project cards carrying the layout on wider screens.
- System fonts only, so the page renders identically on every device and needs no network.
- The accent colour is `--accent` in `styles.css` (`#0f5f52`). Change that one value to change the whole page's colour.
- Accessibility: real headings, landmarks, visible focus rings, contrast checked, `prefers-reduced-motion` respected, and a skip link.
