# Shelf: an OxyQA demo

Shelf is a small book-tracking app built **only** to demo
[OxyQA](https://oxyqa.com). OxyQA reads the acceptance criteria in the issue a
pull request links to, tests each criterion in a real browser against the PR's
preview deploy, and posts one verdict per criterion as a GitHub Check:

| Verdict | Meaning |
|---|---|
| ✅ Passed | The expected result was seen in the browser. |
| ❌ Failed | The expected result was not seen, with hard evidence (video, steps). |
| ❔ Couldn't verify | No verdict either way. Never counted as a failure. |
| 🚫 Not testable via UI | The criterion can't be observed from a browser. |

Each of the three open pull requests below shows a different outcome. Every PR
was written in the style of a coding agent's PR, including the agent's own
"tested ✓" claims, so you can compare those claims with what OxyQA found.

| Issue | Pull request | Expected Check | Recording |
|---|---|---|---|
| #1 Filter books by reading status | PR A `feat/status-filter`: [link to PR] | 4 of 4 criteria pass: [link to Check] | [link] |
| #2 Delete a book | PR B `feat/delete-book`: [link to PR] | 3 pass, criterion 4 fails: [link to Check] | [link] |
| #3 Email me a weekly reading summary | PR C `feat/weekly-summary`: [link to PR] | 2 pass, criterion 3 not testable via UI or couldn't verify (never a fail): [link to Check] | [link] |

Overview video: [link]

## Honesty notes

- **This app is purpose-built for the demo.** It is small on purpose so the
  diffs are easy to read.
- **PR B's bug was planted on purpose.** The delete button removes the book
  from the page right away, but the API route never deletes it from the
  database, so the book comes back after a reload. It is meant to look like an
  honest mistake that a quick diff review would miss.
- The PRs stay open so their Checks stay visible.
- OxyQA version and models used for each recorded run: [fill in per run].
- Each PR was re-run several times before recording to confirm the verdicts are
  stable: [fill in results].
- Raw OxyQA output: [links to the Check Runs and run replays].

## The app

Next.js (App Router, TypeScript) and Postgres. Email and password sign-in with
a signed, HTTP-only session cookie. On `main` you can sign in, list books, add
a book, set its reading status and search by title.

Every preview deploy runs `npm run vercel-build`, which applies the SQL
migrations in `db/migrations/` and seeds the demo user `demo@shelf.test` with
8 books. With the Neon integration on Vercel, each preview gets its own
database branch, so every PR starts from the same data.

### Run it locally

```sh
cp .env.example .env.local   # fill in DATABASE_URL, SESSION_SECRET, DEMO_USER_PASSWORD
npm install
set -a; . ./.env.local; set +a
npm run db:migrate           # migrate + seed
npm run dev
```

Sign in as `demo@shelf.test` with the password you set in `DEMO_USER_PASSWORD`.

### Environment variables

| Name | Where | Purpose |
|---|---|---|
| `DATABASE_URL` | Set by the Neon integration (falls back to `POSTGRES_URL`) | Postgres connection |
| `SESSION_SECRET` | Vercel project env, all environments | Signs the session cookie (32+ characters) |
| `DEMO_USER_PASSWORD` | Vercel project env, Preview and Production | Password for `demo@shelf.test`, set at build time |

## How OxyQA is set up here

- `.oxyqa/context.md`: what the app is and how to test it.
- `.oxyqa/config.yml`: live runs on Vercel `Preview` deployments; acceptance
  criteria come from the linked GitHub issue.
- `.oxyqa/auth.yml`: the scripted sign-in. The email and password are stored
  as encrypted OxyQA repo secrets (`TEST_USER_EMAIL`, `TEST_USER_PASSWORD`),
  never in this repo.
- `docs/demo/`: the source text of the three issues and PR descriptions.
