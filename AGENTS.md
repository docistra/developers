# Documentation project instructions

## About this project

- The public developer docs for the Docistra API, built on [Mintlify](https://mintlify.com), served at https://developers.docistra.com
- Pages are MDX files with YAML frontmatter; configuration lives in `docs.json`
- The API reference tab is generated from `openapi.json`. Keep it in step with the app's `/api/v1` routes (`docistra-app/src/app/api/v1`, `src/lib/public-api`)
- Before Mintlify-specific work, run `npx mint@latest instructions` for current CLI guidance

## Terminology

- Docistra, never Kashfy
- "Clinic" or "organization" for the tenant, "API key", "webhook endpoint", "master record"
- Docistra screens are named as the app shows them: **Settings > Integrations > API**

## Style preferences

- No em dashes: use a hyphen or rewrite the sentence
- Use active voice and second person ("you")
- Keep sentences concise, one idea per sentence
- Use sentence case for headings
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, and code references

## Content boundaries

- Only what an outside developer needs to integrate. No internal tables, jobs or admin pages.
- Search engines stay out (`seo.metatags.robots: noindex` in `docs.json`). Never switch on "Don't index project": it turns `llms.txt` off.
