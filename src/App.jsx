import React, { useState, useEffect, useRef } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import useDebounce from "./hooks/useDebounce";
import { searchBooksByTitle } from "./api/openLibrary";
import "./index.css";

export default function App() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 450);

  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [numFound, setNumFound] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  // common fetch function (supports append)
  const performSearch = async (searchQuery, pageToFetch = 1, append = false) => {
    if (!searchQuery?.trim()) {
      setBooks([]);
      setNumFound(0);
      setPage(1);
      return;
    }
    setLoading(true);
    setError(null);

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const data = await searchBooksByTitle(searchQuery, pageToFetch, controller.signal);
      if (append) setBooks((p) => [...p, ...(data.docs || [])]);
      else setBooks(data.docs || []);
      setNumFound(data.numFound || 0);
      setPage(pageToFetch);
    } catch (err) {
      if (err.name !== "AbortError") setError(err.message || "Failed to fetch");
    } finally {
      setLoading(false);
    }
  };

  // auto-search when user stops typing
  useEffect(() => {
    performSearch(debouncedQuery, 1, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  const loadMore = () => {
    performSearch(debouncedQuery, page + 1, true);
  };

  return (
    <div className="container">
      <header>
        <h1>Book Finder</h1>
        <p className="subtitle">Search books using Open Library (title search)</p>
      </header>

      <SearchBar value={query} onChange={setQuery} onSubmit={() => performSearch(query, 1, false)} />

      {loading && <p className="info">Loading…</p>}
      {error && <p className="error">Error: {error}</p>}

      <main>
        {books.length === 0 && !loading && debouncedQuery && <p className="info">No results found.</p>}
        <section className="grid">
          {books.map((b) => (
            <BookCard key={b.key || `${b.title}-${b.cover_edition_key}`} book={b} />
          ))}
        </section>

        {books.length > 0 && books.length < numFound && (
          <div className="center">
            <button onClick={loadMore} disabled={loading}>
              {loading ? "Loading…" : "Load more"}
            </button>
            <p className="muted">{`Showing ${books.length} of ${numFound} results`}</p>
          </div>
        )}
      </main>

      <footer className="muted small">
        Data from Open Library — <a href="https://openlibrary.org">openlibrary.org</a>
      </footer>
    </div>
  );
}
