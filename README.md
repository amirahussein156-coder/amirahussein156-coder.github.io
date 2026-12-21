# Amira Hussein — portfolio site

One page: `index.html`, `styles.css`, `script.js`, `og.png`. No build step, no frameworks, no external requests. Open `index.html` in a browser and it works.

## Where it is published

Live at **https://amirahussein156-coder.github.io/** from this repository: branch `main`, folder `/ (root)`, GitHub Pages, Deploy from a branch.

## What is in here

- `index.html`, `styles.css`, `script.js`, `og.png` — the page and its sharing card.
- `artefacts/` — the Guru99 Bank documents the third card links to.
- `README.md` — this file.

## The documents on the Guru99 card

The PDFs and spreadsheets sit in `artefacts/` and are linked from the third project card. Keep the folder next to `index.html`, because GitHub Pages serves them as normal downloads from that path:

- `guru99-login-test-cases.pdf`, Login_TC1 to Login_TC7, 9 pages
- `guru99-new-customer-test-cases.pdf`, NC_TC1 to NC_TC27 with the V2 retest column, 44 pages
- `guru99-test-cases-remaining-modules.pdf` and `.xlsx`, 80 cases across the other eleven modules, with the actual result of each one
- `guru99-bug-reports.pdf` and `.xlsx`, Gug_001 to Gug_012 in the report template
- `guru99-execution-summary.pdf` and `.xlsx`, cases, pass and fail by module, defects by severity, retest outcome

The .xlsx files are the working copies; the PDFs are what a reader opens. If you rename a file, change its `href` in `index.html` to match. To add another document, copy it into `artefacts/` and add one `<li>` in the Documents list.

The card's numbers come from these files: 114 cases across thirteen modules, 106 of them executed, twelve defects on Guru99 Bank and eighteen across the three projects. If you run more cases, update the execution summary and the numbers on the card together.

## To change something

- **A repository link.** Each project card has a link slot that is hidden until you fill it. In `index.html`, find the line

```html
<!-- REPOSITORY LINK: paste the URL into href and delete the word hidden. -->
<p class="repo"><a href="#" hidden>Repository on GitHub</a></p>
```

Replace `href="#"` with the repository URL and delete the word `hidden`. If you leave a slot empty, no link is shown, so nothing looks broken.

- **The sharing card.** `og.png` is the image that shows up when the link is pasted into LinkedIn or WhatsApp. The `og:url` and `og:image` tags in `<head>` are relative, so they follow whatever address the site is served from.

## Publishing again

Upload the changed files to the repository root and GitHub Pages rebuilds on its own, usually within a minute. `index.html` must stay at the top level, not inside a subfolder, and `artefacts/` must come with it.
