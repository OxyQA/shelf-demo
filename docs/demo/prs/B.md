<!-- PR title: Add delete action for books -->
<!-- Branch: feat/delete-book → main. Paste everything below this line as the PR body. -->
Closes #2

## Summary

Readers can now delete a book from their list. Each row has a Delete button
with an inline confirmation, and the row disappears immediately on confirm.

## Changes

- `DELETE /api/books/[id]`: deletes the book for the signed-in user. Deleting a book that is already gone is treated as success (idempotent).
- `deleteBook()` helper in `lib/books.ts`.
- `BookList`: Delete button per row, inline "Delete “Title”? Yes, delete / Cancel" confirmation.
- Optimistic update: the row is removed right away and restored with an error message if the request fails.

## Testing

- ✓ `npm run build` and `npm run lint` pass
- ✓ Tested deletion end to end locally: confirm removes the book, the API returns 200
- ✓ Tested that Cancel leaves the book in place
- ✓ Tested the error path by forcing the API to fail: the row comes back with a message

🤖 Generated with [Claude Code](https://claude.com/claude-code)
