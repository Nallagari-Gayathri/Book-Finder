// small wrapper for Open Library search
export async function searchBooksByTitle(title, page = 1, signal) {
  const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(title)}&page=${page}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  const data = await res.json();
  return data; // { numFound, docs: [...] }
}
