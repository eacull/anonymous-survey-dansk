# Aarhus Women's Safety Survey

A Danish-first, English-enabled anonymous web survey for a school fieldwork project about UN Sustainable Development Goal 5.

## Cloudflare Worker

- Production branch: `main`
- Build command: leave blank
- Deploy command: `npx wrangler deploy`
- Static files: `public/`
- Worker entry point: `src/index.js`

The form posts to the Worker route at `/api/submit` and sends each response through Resend. The production Worker is available at `survey.technicull.ca`, with its `workers.dev` address retained as a fallback.

- `RESEND_API_KEY`: Cloudflare Worker secret containing a sending-only Resend API key
- `SURVEY_RECIPIENT`: `erik@technicull.ca`
- `SURVEY_FROM`: `Aarhus Safety Survey <survey@technicull.ca>`

Verify `technicull.ca` in Resend, add its SPF and DKIM records to Cloudflare DNS, and then set `RESEND_API_KEY` with `npx wrangler secret put RESEND_API_KEY` before testing live submissions. The `mail.technicull.ca` hostname is reserved for Resend tracking.

## Local preview

Serve the repository with Wrangler. To test locally, copy `.dev.vars.example` to `.dev.vars`, supply test values, and run `npx wrangler dev`.

The site does not request names, contact details, exact locations, or incident descriptions. Survey answers are emailed and are not stored in a project database.
