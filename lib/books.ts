import { sql } from "./db";
import type { Book, Status } from "./status";

export async function listBooks(userId: string, opts: { query?: string } = {}): Promise<Book[]> {
  const params: unknown[] = [userId];
  let where = "user_id = $1";
  if (opts.query) {
    params.push(`%${opts.query}%`);
    where += ` AND title ILIKE $${params.length}`;
  }
  return sql<Book>(
    `SELECT id, title, author, status FROM books WHERE ${where} ORDER BY created_at DESC`,
    params,
  );
}

export async function addBook(userId: string, title: string, author: string): Promise<void> {
  await sql("INSERT INTO books (user_id, title, author) VALUES ($1, $2, $3)", [userId, title, author]);
}

export async function setStatus(userId: string, bookId: string, status: Status): Promise<boolean> {
  const rows = await sql(
    "UPDATE books SET status = $3, updated_at = now() WHERE id = $1 AND user_id = $2 RETURNING id",
    [bookId, userId, status],
  );
  return rows.length > 0;
}

/** Idempotent: deleting a book that's already gone is not an error. */
export async function deleteBook(userId: string, bookId: string): Promise<void> {
  await sql("DELETE FROM books WHERE id = $1 AND user_id = $2", [bookId, userId]);
}
