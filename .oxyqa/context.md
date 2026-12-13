# Shelf

Shelf is a small book-tracking web app. A signed-in reader keeps a list of
books and marks each one as **Want to read**, **Reading** or **Read**.

It is a purpose-built demo app for OxyQA, so it is deliberately small.

## Test account

- Every preview deployment gets its own fresh database, migrated and seeded at
  build time.
- The seeded user is `demo@shelf.test`. Its password is stored as the repo
  secret `TEST_USER_PASSWORD` (the email is `TEST_USER_EMAIL`). Sign-in is
  scripted in `.oxyqa/auth.yml`, so test cases start already signed in.
- The seed has 8 books: 3 Read, 2 Reading, 3 Want to read. All seeded data is
  fake. It is safe to add, edit or remove books on a preview.

## Where things are

- `/login`: email and password form (labels "Email", "Password"; button
  "Sign in"). Wrong credentials show "Email or password is incorrect."
- `/`: the book list ("My books"). Signed-out visitors are sent to `/login`.
  - "Add a book" form: fields "New book title" and "New book author", button
    "Add book". New books start as Want to read and appear at the top.
  - Search form: field "Search by title" (case-insensitive, partial match),
    button "Search". The search is kept in the URL as `?q=`.
  - Each book row has a select labelled "Reading status for <title>". Changing
    it saves immediately.
- The top bar shows the signed-in email and a "Sign out" button.

## How we test

- Prefer checking what a reader sees, then reload the page to confirm a change
  was saved and not just shown.
- There is no email inbox or scheduler reachable from a preview. Background
  jobs (Vercel cron) only run on the production deployment.
