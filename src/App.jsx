import React, { useLayoutEffect, useRef, useState } from 'react';
import { books, bookById, matchesQuery, normalizeQuery } from './books.js';
import { bookHref, parseHash, useHash } from './hooks.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import WriteModal from './components/WriteModal.jsx';
import Home from './pages/Home.jsx';
import BookDetail from './pages/BookDetail.jsx';

export default function App() {
  const hash = useHash();
  const route = parseHash(hash);
  const book = route.page === 'book' ? bookById(route.id) : undefined;
  const read = Boolean(book && route.read);

  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [writing, setWriting] = useState(false);
  const [savedReviews, setSavedReviews] = useState({});
  const previousBookId = useRef(null);
  const focusNewReview = useRef(false);
  const nextReviewId = useRef(0);

  const reviews = book ? [...(savedReviews[book.id] ?? []), ...book.reviews] : [];

  // 해시가 바뀌면 메뉴를 닫고, 알맞은 위치로 이동합니다.
  // (읽기 전 ↔ 읽은 후 전환은 같은 책이라 스크롤을 유지합니다.)
  useLayoutEffect(() => {
    setMenuOpen(false);
    if (book) {
      if (previousBookId.current !== book.id) {
        window.scrollTo(0, 0);
        document.getElementById('book-title')?.focus({ preventScroll: true });
      }
      previousBookId.current = book.id;
      return;
    }
    previousBookId.current = null;
    const target = route.anchor && document.getElementById(route.anchor);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  // 방금 남긴 한 줄로 포커스를 옮깁니다.
  function focusLatestReview() {
    if (!focusNewReview.current) return;
    const latest = document.getElementById('latest-review');
    if (latest) {
      focusNewReview.current = false;
      latest.focus();
    }
  }

  useLayoutEffect(() => {
    if (read) focusLatestReview();
  }, [savedReviews, read]);

  function saveReview(review) {
    nextReviewId.current += 1;
    const saved = { ...review, id: `mine-${nextReviewId.current}`, mine: true };
    focusNewReview.current = true;
    setSavedReviews((previous) => ({ ...previous, [book.id]: [saved, ...(previous[book.id] ?? [])] }));
    if (!read) window.location.hash = bookHref(book.id, true);
  }

  // 후보를 고르면 그 책의 상세 페이지로 이동합니다.
  function openBook(id) {
    setQuery('');
    window.location.hash = bookHref(id);
  }

  // 검색을 제출했을 때, 맞는 책이 딱 한 권이면 그 책의 상세 페이지로 이동합니다.
  // 여러 권이면 베스트셀러 목록에서 결과를 고르고, 없으면 목록에 안내를 보여줍니다.
  function search(value) {
    const term = normalizeQuery(value);
    const found = term ? books.filter((item) => matchesQuery(item, term)) : [];
    if (found.length === 1) {
      openBook(found[0].id);
      return;
    }
    setQuery(value);
    if (route.page === 'home') document.getElementById('books')?.scrollIntoView();
    else window.location.hash = 'books';
  }

  return (
    <div className="site" id="top">
      <Header
        isDetail={Boolean(book)}
        query={query}
        onQueryChange={setQuery}
        onSearch={search}
        onOpenBook={openBook}
        menuOpen={menuOpen}
        onMenuChange={setMenuOpen}
      />
      {book ? (
        <BookDetail
          key={book.id}
          book={book}
          read={read}
          reviews={reviews}
          onWrite={() => setWriting(true)}
          onSubmit={saveReview}
        />
      ) : (
        <Home query={query} savedReviews={savedReviews} onReset={() => setQuery('')} />
      )}
      <Footer />
      <WriteModal
        book={book ?? bookById('relations')}
        open={writing && Boolean(book)}
        onClose={() => {
          setWriting(false);
          // 모달이 닫히면서 포커스가 버튼으로 돌아가므로, 그 뒤에 새 한 줄로 옮깁니다.
          requestAnimationFrame(() => focusLatestReview());
        }}
        onSubmit={(review) => {
          saveReview(review);
          setWriting(false);
        }}
      />
    </div>
  );
}
