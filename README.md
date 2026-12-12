# andyquach.com

Personal site for Andy Quach. Next.js 16 (App Router, fully static), React 19, hand-written CSS in
`app/globals.css`, deployed by Railway (project "andy-quach-website") on every push to `main`. Pull requests get
a Railway preview environment.

## Updating the site

Almost every change is an edit to **`content/site.ts`**, which can be done in the GitHub web editor.

| To change | Edit |
| --- | --- |
| Role, company, city, headline, meta description | `content/site.ts`: `role`, `company`, `location`, `headline`, `description` |
| The "Now" box on the home page | `content/site.ts`: `now`, then set `updated` to today |
| Selected work cards | `content/site.ts`: `work` |
| Away from work (home) | `content/site.ts`: `personal` |
| Facts for language models (`/llms.txt`) | `content/site.ts`: `facts` |
| Writing list | `content/writing.ts`: add a post after publishing it on Substack |
| Long-form case studies | `app/work/page.tsx`, `app/personal/page.tsx` |
| Charts | `components/charts/*` (each caption names its source) |

The Person schema, sitemap dates, footer and `/llms.txt` are all generated from `content/site.ts`, so
there is nothing else to keep in step.

**Always bump `updated`** in `content/site.ts` when you review it. The weekly "Content freshness"
GitHub check fails once that date is more than 120 days old, as a reminder to refresh the Now box.

## Routine

- **Monthly:** review the Now box and role; merge any Dependabot pull requests that pass CI.
- **Quarterly:** refresh case-study figures (Bitcoinity, Companies House filings) and press links.
- **On a job or city change:** edit `content/site.ts` and bump `updated`.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

Contact form submissions go to Formspree (`components/ContactForm.tsx`); booking links go to cal.com.
