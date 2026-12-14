import { useEffect, useState } from 'react';

// #book-<id>        → 책 상세 · 읽기 전
// #book-<id>/read   → 책 상세 · 읽은 후
// 그 밖의 해시       → 홈 (#books, #readers, #store …)
export function parseHash(hash) {
  const match = hash.match(/^#book-([^/]+?)(?:\/(read))?$/);
  if (match) return { page: 'book', id: match[1], read: Boolean(match[2]) };
  return { page: 'home', anchor: hash.slice(1) };
}

export const bookHref = (id, read = false) => `#book-${id}${read ? '/read' : ''}`;

export function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  return hash;
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const sync = () => setMatches(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [query]);
  return matches;
}
