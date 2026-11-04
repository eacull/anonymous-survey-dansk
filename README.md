# Aarhus Women's Safety Survey

A Danish-first, English-enabled anonymous web survey for a school fieldwork project about UN Sustainable Development Goal 5.

## Cloudflare Worker

- Production branch: `main`
- Build command: leave blank
- Deploy command: `npx wrangler deploy`
- Static files: `public/`
- Worker entry point: `src/index.js`

The form posts to the Worker route at `/api/submit` and sends each response through Cloudflare Email Service. The production Worker is available at `survey.technicull.ca`, with its `workers.dev` address retained as a fallback.

- `SURVEY_RECIPIENT`: `ecull@outlook.com`
- `SURVEY_FROM`: `survey@technicull.ca`
- `EMAIL`: Cloudflare Email Service binding restricted to the addresses above

Onboard `technicull.ca` under Cloudflare Email Service → Email Sending before testing live submissions. Each email contains a formatted HTML table, a plain-text copy, and a CSV attachment for Excel aggregation.

## Local preview

Serve the repository with Wrangler. To test locally, copy `.dev.vars.example` to `.dev.vars`, supply test values, and run `npx wrangler dev`.

The site does not request names, contact details, exact locations, or incident descriptions. Survey answers are emailed and are not stored in a project database.

## Results page

`public/results.html` presents an aggregate, bilingual snapshot of the collected responses and is linked from the survey header and footer. It deliberately avoids publishing respondent-level rows, timestamps, or linked demographic profiles. Free-text suggestions must be reviewed, de-identified, and paraphrased before publication.

Because submissions are delivered by email rather than stored in a database, the public results page is a curated snapshot rather than a live dashboard. Update `public/results.js` and the displayed update date only after reviewing each new batch for privacy.
