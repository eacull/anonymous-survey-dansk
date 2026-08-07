# Aarhus Women's Safety Survey

A Danish-first, English-enabled anonymous web survey for a school fieldwork project about UN Sustainable Development Goal 5.

## Cloudflare Worker

- Production branch: `main`
- Build command: leave blank
- Deploy command: `npx wrangler deploy`
- Static files: `public/`
- Worker entry point: `src/index.js`

The form posts to the Worker route at `/api/submit`. Configure these production variables/secrets in Cloudflare:

- `SURVEY_RECIPIENT`: the verified address that receives results
- `SURVEY_FROM`: an address on a domain onboarded to Cloudflare Email Service
- `EMAIL`: a Cloudflare Email Service send binding restricted to `SURVEY_RECIPIENT`

Enable Cloudflare Email Service for the sending domain and verify the recipient before testing live submissions.

## Local preview

Serve the repository with Wrangler. To test locally, copy `.dev.vars.example` to `.dev.vars`, supply test values, and run `npx wrangler dev`.

The site does not request names, contact details, exact locations, or incident descriptions. Survey answers are emailed and are not stored in a project database.
