# Personal Article Hub

Standalone, empty shell for a personal reading site.
Streaming-app layout (Netflix / Peacock feel), built first for a
100-inch TV at 8–12 feet, then phone and tablet.

## Files

- `index.html` — the shell. Layout, reader, navigation, saved progress.
  Do not edit this to add articles.
- `articles.js` — the single data file. Add one entry per article here.

## Adding an article

Add an object to `window.ARTICLES` in `articles.js`:

- `id` — unique string
- `title`, `subtitle` (hook)
- `coverImage` — image URL, or `""` for a generated cover
- `sourceType` — `"web"` or `"photo"`
- `sourceUrl` — optional
- `algorithmId` — which individual development algorithm produced it
- `topics` — array of tags
- `readMinutes`, `addedDate`, `lastUpdatedDate`
- `mood` — `"quick"`, `"deep-dive"`, `"visual"`, or `"reference"`
- `blocks` — ordered reader content blocks

## Reader blocks

- `{ "type": "heading", "text": "..." }`
- `{ "type": "subheading", "text": "..." }`
- `{ "type": "paragraph", "text": "..." }`
- `{ "type": "quote", "text": "..." }` — pull-quote
- `{ "type": "callout", "title": "...", "text": "..." }`
- `{ "type": "image", "src": "...", "alt": "...", "caption": "..." }`
- `{ "type": "steps", "items": ["...", "..."] }` — numbered steps
- `{ "type": "list", "items": ["...", "..."] }` — bulleted list
- `{ "type": "table", "headers": ["..."], "rows": [["...", "..."]] }`
- `{ "type": "divider" }`

## Behavior

- Arrow keys / TV remote: move across cards and rows. Enter opens.
  Escape / Back returns.
- Reader on wide screens: page-by-page flip mode (left/right arrows).
  Reader on phone: vertical scroll with a top progress bar.
- Reading position, finished status, and Save for Later are stored in
  the browser (localStorage key `articleHubStateV1`), so
  Continue Reading updates on its own. No sync across devices.
