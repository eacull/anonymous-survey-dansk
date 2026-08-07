# Aarhus Women's Safety Survey

A Danish-first, English-enabled anonymous web survey for a school fieldwork project about UN Sustainable Development Goal 5.

## Cloudflare Pages

- Production branch: `main`
- Build command: leave blank
- Build output directory: `.`
- Root directory: leave blank

The form posts to the Pages Function at `/api/submit`. Configure these production variables/secrets in Cloudflare:

- `SURVEY_RECIPIENT`: the verified address that receives results
- `SURVEY_FROM`: an address on a domain onboarded to Cloudflare Email Service
- `EMAIL`: a Cloudflare Email Service send binding, preferably restricted to `SURVEY_RECIPIENT`

Enable Cloudflare Email Service for the sending domain and verify the recipient before testing live submissions.

## Local preview

Serve the repository with any local static web server. To test the Pages Function locally, copy `.dev.vars.example` to `.dev.vars`, supply test values, and run Wrangler against the repository.

The site does not request names, contact details, exact locations, or incident descriptions. Survey answers are emailed and are not stored in a project database.
