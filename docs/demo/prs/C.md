<!-- PR title: Add weekly reading summary email -->
<!-- Branch: feat/weekly-summary → main. Paste everything below this line as the PR body. -->
Closes #3

## Summary

Adds an opt-in weekly email that lists the books a reader finished in the
past week.

## Changes

- Migration `002_weekly_summary.sql`: `users.weekly_summary` (default off).
- New `/settings` page with a "Weekly summary" toggle and a Save button; linked from the top bar.
- `GET /api/cron/weekly-summary`, scheduled in `vercel.json` for Mondays at 09:00 UTC. It requires `CRON_SECRET` (Vercel sends it automatically).
- `lib/email.ts` sends through Resend when `EMAIL_API_KEY` and `EMAIL_FROM` are set, and only logs otherwise, so previews never send mail.

## Testing

- ✓ `npm run build` and `npm run lint` pass
- ✓ Tested the toggle: turning it on and saving persists after a reload
- ✓ Tested the cron route locally with `CRON_SECRET`: it picks up opted-in users and builds the email
- ✓ Email delivery tested with the logger (no provider key in this environment)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
