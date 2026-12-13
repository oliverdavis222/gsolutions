# G Solutions website

Marketing website for G Solutions: digital marketing and consulting, Burbank, California.
Built with [Astro](https://astro.build) and output as a fully static site (plain HTML, CSS and a little JavaScript).

## Edit company details

All company facts live in **`src/site.config.mjs`**: name, domain, email, address, legal entity,
registration number, response time, contact-form settings and social links. Every page, the footer,
the legal pages and the search-engine metadata read from that file.

Values still shown as `[Like this]` or `example.com` are placeholders. `npm run build` prints a
reminder listing any that are left.

> **Honesty rule:** the site makes no claims about past clients, results, awards or years in
> business. Only add facts (`site.facts`) that are true and verifiable.

Page copy lives in:

| What | File |
| --- | --- |
| Services (consulting + marketing) | `src/data/services.mjs` |
| Process, commitments, engagement models, audiences, platforms, FAQ | `src/data/content.mjs` |
| Page layouts | `src/pages/*.astro` |
| Design system (colors, type, layout) | `src/styles/global.css` |

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # serves dist/
```

## Contact form

By default (`contactForm.endpoint` empty) the form validates input and opens the visitor's email app
with the enquiry pre-filled, addressed to `site.email`. To receive submissions directly instead,
create a form at a form service such as Formspree, Basin or Getform, then paste its POST
endpoint into `contactForm.endpoint`. Put any hidden fields it requires in
`contactForm.hiddenFields`.

## Hosting (Vercel)

The site is the Vercel project `gsolutions`, deployed from this folder with the Vercel CLI
(`npm install --global vercel`, then `vercel login`). To publish changes:

```bash
vercel deploy --prod
```

`vercel.json` makes `https://www.gsolutionsinc.com` the main address: the bare domain redirects to
`www`, and page URLs get a trailing slash. To deploy automatically on every push instead, push this
repository to GitHub and run `vercel git connect`.

DNS stays at GoDaddy (nameservers `ns51/ns52.domaincontrol.com`). The two records that point the
domain at Vercel:

| Type  | Name | Value                                  |
| ----- | ---- | -------------------------------------- |
| A     | @    | `216.198.79.1`                         |
| CNAME | www  | `8c50ae4ae26323ad.vercel-dns-017.com.` |

Note: Vercel's Hobby (free) plan is limited to non-commercial use. Moving the project to Pro, or to
another host, only needs these two records changed.

## Notes

- Fonts (Instrument Serif and Geist) are self-hosted, so no third-party font requests are made.
- No cookies or analytics are installed. If you add analytics, update `src/pages/privacy.astro`.
- `public/og.png` is the link-preview image used when the site is shared.
- Client-side scripts live in `public/js/` as plain files. Astro 7.4's bundled `<script>` handling
  fails at build time ("Cannot find the built path"), so the site does not depend on it.
