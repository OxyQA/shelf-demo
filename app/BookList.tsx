"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { STATUSES, STATUS_LABELS, type Book, type Status } from "@/lib/status";

export default function BookList({ books: initial, emptyMessage }: { books: Book[]; emptyMessage: string }) {
  const router = useRouter();
  const [books, setBooks] = useState(initial);
  const [error, setError] = useState<string | null>(null);

  async function changeStatus(book: Book, status: Status) {
    setError(null);
    setBooks((list) => list.map((b) => (b.id === book.id ? { ...b, status } : b)));
    const res = await fetch(`/api/books/${book.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      setBooks((list) => list.map((b) => (b.id === book.id ? book : b)));
      setError(`Couldn't update “${book.title}”. Please try again.`);
      return;
    }
    router.refresh();
  }

  if (books.length === 0) return <p className="empty">{emptyMessage}</p>;

  return (
    <>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      <ul className="books" aria-label="Books">
        {books.map((book) => (
          <li key={book.id}>
            <div>
              <div className="title">{book.title}</div>
              <div className="author">{book.author}</div>
            </div>
            <div className="actions">
              <select
                aria-label={`Reading status for ${book.title}`}
                value={book.status}
                onChange={(e) => changeStatus(book, e.target.value as Status)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
