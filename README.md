# Moss41 QA — Cypress E2E Test Suite

An end-to-end test suite for [moss41.ie](https://www.moss41.ie), a personal terminal/hacker-themed
blog. Built as a portfolio piece to demonstrate Cypress testing against a real,
production website rather than a toy app.

## Why this is testing against production

There is no staging environment for this site, so every test here runs against
the live URL. That constraint shaped a few deliberate design decisions, listed
below, which are also the parts of this repo most worth pointing to in an
interview or proposal.

### 1. The site is behind a JS bot-challenge

`https://www.moss41.ie` serves a small obfuscated script (AES-decrypts a
cookie, then redirects) before the real page loads. Tools that don't execute
JavaScript — `curl`, `fetch`, Cypress's own `cy.request()` on a fresh
session — get served only that stub. Cypress's browser-driven `cy.visit()`
executes it transparently because it's a real browser, so the suite is
written to lean on `cy.visit()` for anything that needs the real page, and
only uses `cy.request()` after a `cy.visit()` has already happened in the
test (see `error_handling.cy.js`) so the challenge cookie is already set.

### 2. Mutating forms are intercepted, never really submitted

Login, sign-up, "forgot password", and the newsletter form all write to a
real production database / send real email on this site. There's no test
account or sandboxed backend. So instead of skipping form coverage, every
test that would create a real account, reset a real password, or subscribe a
real email uses `cy.intercept()` to stub the response **before** asserting
the request was built correctly (right endpoint, right body). The request
never reaches the server, but the test still proves the form would have sent
the right data. See `forms.cy.js`.

Read-only actions (search, navigation, viewing posts) hit the live site for
real, since they're safe.

### 3. Accessibility scanning, scoped to a reliable signal

`accessibility.cy.js` runs `cypress-axe` against the homepage, sign-up and
contact pages and asserts zero critical/serious violations — and currently
passes. Two pages (Discover, Terminal) have real, currently-unfixed
violations; rather than let those make the whole suite flaky/red forever,
they're pulled into `known_issues.cy.js` as documented, skipped regression
tests with the exact axe rule that's failing. Flip `it.skip` → `it` once
they're fixed and they become live regression tests.

### 4. Real bugs found while building this

QA work should surface bugs, not just prove the happy path. Two real issues
were found exploring the site and are documented (and regression-tested, but
skipped) in `known_issues.cy.js`:

- `/cookie-preferences.php` renders a completely blank page instead of cookie
  preference controls.
- `#animationButton` is used as the `id` for **two** different elements (the
  navbar's "Pause Animation" button and the login form's submit button) —
  invalid HTML and a real risk for anything that queries by that id.
- (a11y, critical) the interactive terminal's `#term-input` has no accessible
  label.
- (a11y, serious) the Discover page's RSS link is only distinguishable from
  surrounding text by color.

## What's covered

| Spec | Covers |
|---|---|
| `homepage.cy.js` | Title, branding, nav, quote section, post cards, footer |
| `navigation.cy.js` | Navbar + footer links, brand-logo-to-home, post card → post page |
| `cookie_consent.cy.js` | Banner shown on first visit, Accept/Decline set the right cookie, doesn't reappear |
| `search.cy.js` | Navbar search, direct search URL, no-results case |
| `blog_posts.cy.js` | All-posts listing, opening a post, related posts / comments sections |
| `forms.cy.js` | Login, sign-up, forgot-password, newsletter — field structure, HTML5 validation, intercepted submission |
| `terminal.cy.js` | The site's interactive fake-terminal easter egg (`help`, `ls`, `whoami`, unknown command, `clear`) |
| `responsive.cy.js` | Mobile nav collapse/expand, desktop nav, footer on small viewports, animation toggle button |
| `error_handling.cy.js` | 404 status + message for an unknown URL |
| `accessibility.cy.js` | axe-core scan (critical/serious) on pages that currently pass clean |
| `known_issues.cy.js` | Documented, skipped regression tests for real bugs found above |

## Running it

```bash
npm install
npm test            # headless run, all specs
npm run test:headed # same, with a visible browser
npm run cy:open      # interactive Cypress runner
```

### A note for this specific machine

If you see Cypress fail with `bad option: --smoke-test`, it's because the
`ELECTRON_RUN_AS_NODE` environment variable is set globally in this shell,
which makes Cypress's bundled Electron binary run as plain Node and choke on
its own CLI flags. The npm scripts above already route through
`scripts/run-cypress.js`, which strips that variable just for the Cypress
child process — no need to touch your shell profile.

## Stack

- [Cypress](https://www.cypress.io/) 15.x
- [cypress-axe](https://github.com/component-driven/cypress-axe) for
  accessibility scanning
- Retries enabled in `runMode` (2 attempts) to absorb normal network flakiness
  against a live, free-tier-hosted site without masking real failures
