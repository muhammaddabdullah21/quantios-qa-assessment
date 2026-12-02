# Quantios QA Assessment

## 1. Playwright UI tests

```bash
npm install
npx playwright install chromium
npm test
npm run report
```

Before running the tests, replace the `null` username and password in `tests/credentials.json` with a dedicated assessment test account. The test suite reads credentials only from this file.

The suite covers successful login, form button validation, invalid input formats, and invalid-password feedback. The invalid-username-format test currently exposes a gap in the site: the login form accepts malformed username text without disabling the button.

Page objects are in `pages/`; test specs are in `tests/`.

## 2. Postman

Import `postman/Quantios_Watchlist.postman_collection.json`.
Run `watchlist_post` first, then `watchlist_get`.
