# Docistra Developers

The public developer docs for the Docistra API, served at https://developers.docistra.com (Mintlify).

- Pages are MDX files; `docs.json` holds the navigation and branding.
- The API reference tab is generated from `openapi.json`. Keep it in step with the app's `/api/v1` routes (`docistra-app/src/app/api/v1`, `src/lib/public-api`).
- `style.css` and `docistra.js` load the Docistra Sans font (`fonts/DocistraSansBody.woff2`, variable 100-900) on every page.
- The site is kept out of search engines with the `robots: noindex` meta tag in `docs.json`. Don't use Mintlify's "Don't index project" setting: it turns `llms.txt` off, and the app's API settings page points AI agents at `https://developers.docistra.com/llms.txt`.

## Preview locally

```bash
npm i -g mint
mint dev
```
