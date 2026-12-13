// Runs at build time (`npm run vercel-build`): applies db/migrations/*.sql in
// order, then (re)seeds the demo user and their books so every preview starts
// from the same known state. Safe to run repeatedly.
import { randomBytes, scryptSync } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import pg from "pg";

const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
if (!url) {
  console.error("migrate: DATABASE_URL is not set");
  process.exit(1);
}

const DEMO_EMAIL = "demo@shelf.test";
const SEED_BOOKS = [
  ["The Left Hand of Darkness", "Ursula K. Le Guin", "read"],
  ["Middlemarch", "George Eliot", "read"],
  ["The Remains of the Day", "Kazuo Ishiguro", "read"],
  ["Piranesi", "Susanna Clarke", "reading"],
  ["The Overstory", "Richard Powers", "reading"],
  ["Beloved", "Toni Morrison", "want_to_read"],
  ["A Psalm for the Wild-Built", "Becky Chambers", "want_to_read"],
  ["The Dispossessed", "Ursula K. Le Guin", "want_to_read"],
];

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  return `scrypt$${salt}$${scryptSync(password, salt, 64).toString("hex")}`;
}

const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  await client.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())",
  );
  const dir = path.join(process.cwd(), "db", "migrations");
  const files = readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();
  const { rows } = await client.query("SELECT name FROM schema_migrations");
  const applied = new Set(rows.map((r) => r.name));
  for (const file of files) {
    if (applied.has(file)) continue;
    await client.query("BEGIN");
    await client.query(readFileSync(path.join(dir, file), "utf8"));
    await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
    await client.query("COMMIT");
    console.log(`migrate: applied ${file}`);
  }

  const password = process.env.DEMO_USER_PASSWORD;
  if (!password) {
    console.warn("migrate: DEMO_USER_PASSWORD not set, skipping seed");
  } else {
    await client.query("BEGIN");
    const user = await client.query(
      `INSERT INTO users (email, password_hash) VALUES ($1, $2)
       ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash
       RETURNING id`,
      [DEMO_EMAIL, hashPassword(password)],
    );
    const userId = user.rows[0].id;
    await client.query("DELETE FROM books WHERE user_id = $1", [userId]);
    // Spread created_at over past days so the list order is stable.
    for (const [i, [title, author, status]] of SEED_BOOKS.entries()) {
      await client.query(
        `INSERT INTO books (user_id, title, author, status, created_at, updated_at)
         VALUES ($1, $2, $3, $4, now() - make_interval(days => $5), now() - make_interval(days => $5))`,
        [userId, title, author, status, SEED_BOOKS.length - i],
      );
    }
    await client.query("COMMIT");
    console.log(`migrate: seeded ${DEMO_EMAIL} with ${SEED_BOOKS.length} books`);
  }
} catch (err) {
  await client.query("ROLLBACK").catch(() => {});
  console.error("migrate: failed:", err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
