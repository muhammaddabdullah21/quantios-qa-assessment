# Quantios QA Assessment

## 1. Playwright UI test (successful login)
```
npm install
npx playwright install chromium
cp tests/credentials.example.json tests/credentials.json
# Edit tests/credentials.json with a test account; keep it private.
npm test
npm run report
```
- Login credentials are read from `tests/credentials.json`, which is ignored by Git.
- Do not commit or share the credentials file; use a dedicated test account.
- Page Object Model in `pages/`, specs in `tests/`.

## 2. Postman
Import `postman/Quantios_Watchlist.postman_collection.json`.
Set `baseUrl`, `watchlistPath` (and `token` + enable the Authorization header if the API needs it).
Run `watchlist_post` first, then `watchlist_get` (or use the Collection Runner).
