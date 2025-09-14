import React from "react";

const placeholder = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="260"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#aaa" font-size="16">No Cover</text></svg>`
)}`;

export default function BookCard({ book }) {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : placeholder;

  const authors = book.author_name?.join(", ") ?? "Unknown author";
  const year = book.first_publish_year ?? "—";

  return (
    <article className="book-card">
      <img src={coverUrl} alt={`Cover of ${book.title}`} loading="lazy" />
      <div className="meta">
        <h3>{book.title}</h3>
        <p className="authors">{authors}</p>
        <p className="year">First published: {year}</p>
      </div>
    </article>
  );
}
