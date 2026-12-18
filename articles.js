/* Personal Article Hub — article data file.
   This is the ONLY file to edit when adding articles. The shell (index.html)
   never changes. Leave the list empty and the hub shows clean empty shelves.

   Each article entry:
   {
     id: "unique-id",
     title: "Article title",
     subtitle: "One or two line hook",
     coverImage: "https://.../cover.jpg",        // "" gives a generated cover
     sourceType: "web",                          // "web" | "photo"
     sourceUrl: "https://...",                   // optional
     algorithmId: "which algorithm produced it",
     topics: ["Topic A", "Topic B"],
     readMinutes: 12,
     addedDate: "2026-12-18",
     lastUpdatedDate: "2026-12-18",
     mood: "deep-dive",                          // "quick" | "deep-dive" | "visual" | "reference"
     blocks: [ ...reader blocks, see README.md... ]
   }
*/
window.ARTICLES = [
];
