<!-- PR title: Add reading-status filter to the book list -->
<!-- Branch: feat/status-filter → main. Paste everything below this line as the PR body. -->
Closes #1

## Summary

Adds a status filter above the book list so readers can narrow it to
Reading, Read or Want to read.

## Changes

- New `StatusFilter` component: All / Reading / Read / Want to read, rendered as links.
- The selected status is stored in the URL (`?status=read`), so it survives a reload and can be shared.
- `listBooks` accepts an optional `status` and filters in SQL.
- Search keeps the active filter, and the filter keeps the active search.
- Empty state reads "No books with this status" when a filter matches nothing.

## Testing

- ✓ `npm run build` and `npm run lint` pass
- ✓ Tested each filter option locally against the seeded data
- ✓ Tested that the filter is still selected after a reload
- ✓ Tested the empty state

🤖 Generated with [Claude Code](https://claude.com/claude-code)
