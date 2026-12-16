# AVMC Central Library website

Static site (HTML, CSS, JavaScript). No server or build step is needed to run it.

## Publish on GitHub Pages
1. Create or open the repository, for example `library-avmc/vmpc`.
2. Upload the contents of this folder so `index.html` is at the top level. Include `.nojekyll`.
3. Settings, Pages, Deploy from a branch, `main`, `/ (root)`, Save.

## Everyday updates
- Notices, headline numbers, newsletter issues: edit `assets/data/site-data.js` (keep the quotes and commas).
  To link a LibPulse issue, paste its web address into that issue's `link:`.
- Journals, new arrivals, collection and department figures: files in `assets/data/`
  (`journals-data.js`, `arrivals-data.js`, `central-data.js`). They are generated from the library's records;
  ask Claude to regenerate them each year.
- Pages are produced by `build.py`. After changing it, run `python3 build.py`.

## Please confirm before publishing
- Collection totals (10,383 titles, 15,435 volumes) come from the subject-wise accession summary. Other library
  documents quote 17,000+ volumes and 9,365 titles. Use one official figure everywhere.
- E-resource access notes (JSTOR, SciVal) should match current subscriptions.
- Do not upload prices, student or staff personal data to this public repository.
