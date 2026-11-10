# Marco Faelli — sito personale

Static site built with [Astro](https://astro.build). Content lives in this repository as Markdown and JSON files, and is edited through [Pages CMS](https://pagescms.org), so there is no database or server to run. Hosting on Vercel's free plan; the only cost is the domain.

## Run it locally

```bash
npm install
npm run dev
```

The site is served at http://localhost:4321. `npm run build` produces the static site in `dist/`.

## Where things are

| What | Where |
| --- | --- |
| Blog posts (articles and essays) | `src/content/blog/*.md` |
| Events | `src/content/eventi/*.md` |
| Books, with their presentations | `src/content/libri/*.md` |
| Biography / CV | `src/data/curriculum.json` |
| Name, home page text, email, social links | `src/data/sito.json` |
| Uploaded images | `src/media/` |
| Colours and typography | `src/styles/global.css` |
| CMS fields and labels | `.pages.yml` |

Images in `src/media` are resized and converted to WebP at build time, so photos can be uploaded straight from a phone.

## Going live

1. **GitHub** — create a repository (private is fine) and push this folder to it.
2. **Vercel** — "Add New → Project", import the repository. Astro is detected automatically; no settings to change. Every push to `main` redeploys the site in about a minute.
3. **Domain** — buy the domain at any registrar, add it under Vercel → Project → Settings → Domains and set the DNS records Vercel shows. Then add an environment variable `SITE_URL` (for example `https://www.marcofaelli.com`) under Settings → Environment Variables and redeploy: it is used for the sitemap, RSS feed and link previews.

## The editor (Pages CMS)

1. Sign in at https://app.pagescms.org with the GitHub account that owns the repository and install the Pages CMS GitHub App on this repository only.
2. Open the repository in Pages CMS: the sections defined in `.pages.yml` appear in the sidebar (Blog, Eventi, Libri, Biografia, Impostazioni del sito).
3. Invite Marco from **Collaborators** with his email address. He signs in by email, without a GitHub account.

Saving in the CMS commits to the repository, and Vercel publishes the change. `GUIDA.md` is a short guide in Italian for whoever writes the content.

## Contact form

The form sends messages through [Web3Forms](https://web3forms.com) (free, no account: you enter the destination email and receive an access key).

1. Request a key with the address that should receive the messages.
2. Put it in `chiave_web3forms` in `src/data/sito.json`. The key is meant to be public.

Until a key is set, the form opens the visitor's email program addressed to `email` from `sito.json`; if that is empty too, it tells the visitor the form is not active yet.

## Before launch

- Fill in `email` in `src/data/sito.json` (or from "Impostazioni del sito" in the CMS) and add the Web3Forms key.
- Replace the placeholder content, all marked "Esempio": the three events, the blog post "Esempio · Il primo articolo del blog", and the presentations listed in the two books.
- Add what is still missing for the books: publisher, year, pages, ISBN, purchase link, and cover images (a typographic cover is drawn when there is none).
- Add a portrait in "Impostazioni del sito → Ritratto": it appears on the home page and on the biography.
- Read `src/pages/privacy.astro` and adjust it to the real situation.

## Image credits

- Giovanni Boldini, *Ritratto di Giuseppe Verdi* (1886), Galleria Nazionale d'Arte Moderna, Rome — public domain, via Wikimedia Commons / Google Art Project.
- Giacomo Puccini, photograph by A. Dupont (1908), Library of Congress, LCCN 93503127 — public domain, via Wikimedia Commons.
