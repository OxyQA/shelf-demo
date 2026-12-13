import Link from "next/link";
import { addBookAction } from "./actions";
import BookList from "./BookList";
import TopBar from "./TopBar";
import { requireUser } from "@/lib/auth";
import { listBooks } from "@/lib/books";

export const dynamic = "force-dynamic";

export default async function BooksPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const user = await requireUser();
  const q = (await searchParams).q?.trim() ?? "";
  const books = await listBooks(user.id, { query: q });
  const emptyMessage = q ? "No books match your search." : "No books yet. Add your first one above.";

  return (
    <>
      <TopBar email={user.email} />
      <main>
        <h1>My books</h1>

        <form action={addBookAction} className="row" aria-label="Add a book">
          <label>
            New book title
            <input name="title" required maxLength={200} />
          </label>
          <label>
            New book author
            <input name="author" required maxLength={200} />
          </label>
          <button type="submit">Add book</button>
        </form>

        <form method="get" action="/" className="row" role="search">
          <label>
            Search by title
            <input name="q" type="search" defaultValue={q} />
          </label>
          <button type="submit" className="secondary">
            Search
          </button>
          {q && <Link href="/">Clear search</Link>}
        </form>

        <BookList key={books.map((b) => b.id + b.status).join()} books={books} emptyMessage={emptyMessage} />
      </main>
    </>
  );
}
