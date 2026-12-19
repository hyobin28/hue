import React, { useEffect, useRef, useState } from 'react';
import searchIcon from '../../assets/icon-search.svg';
import SearchBar from './SearchBar.jsx';
import { books, matchesQuery, normalizeQuery } from '../books.js';

const MAX_SUGGESTIONS = 5;

// 입력한 글자로 책 후보를 고릅니다. 제목이 맞는 책을 먼저, 그다음 저자·출판사가 맞는 책을 보여줘요.
function suggestionsFor(query) {
  const term = normalizeQuery(query);
  if (!term) return [];
  const byTitle = (book) => book.title.normalize().toLowerCase().includes(term);
  return books
    .filter((book) => matchesQuery(book, term))
    .sort((a, b) => Number(byTitle(b)) - Number(byTitle(a)))
    .slice(0, MAX_SUGGESTIONS)
    .map((book) => ({ id: book.id, title: book.title, sub: book.author }));
}

export default function Header({ isDetail, query, onQueryChange, onSearch, onOpenBook, menuOpen, onMenuChange }) {
  // 모바일에서는 검색창이 접혀 있다가, 돋보기를 누르면 헤더 아래로 펼쳐집니다.
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInput = useRef(null);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  return (
    <header className="header">
      <div className="header__inner container">
        {isDetail && (
          <a className="header__back" href="#books" aria-label="책 둘러보기" data-ix="HD-06">‹</a>
        )}
        <a className="logo" href="#top" aria-label="HUE 홈" data-ix="HD-01">HUE</a>
        <nav id="main-menu" className="gnb" data-ix="HD-02" aria-label="주 메뉴" onClick={() => onMenuChange(false)}>
          <a href="#books">책 둘러보기</a>
          <a href="#readers">독자들의 한 줄</a>
          <a href="#store">공간 안내</a>
        </nav>
        <SearchBar
          id="header-search"
          className={searchOpen ? 'header__search-form header__search-form--open' : 'header__search-form'}
          ix="HD-03"
          label="상단 책 검색"
          placeholder="어떤 책을 찾고 있나요?"
          value={query}
          onChange={onQueryChange}
          onSearch={(value) => {
            setSearchOpen(false);
            onSearch(value);
          }}
          inputRef={searchInput}
          term={normalizeQuery(query)}
          suggestions={suggestionsFor(query)}
          onPick={(id) => {
            setSearchOpen(false);
            onOpenBook(id);
          }}
        />
        <div className="header__actions">
          {!isDetail && (
            <button
              className="header__search"
              data-ix="HD-05"
              type="button"
              aria-label="책 검색"
              aria-controls="header-search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((open) => !open)}
            >
              <img src={searchIcon} alt="" width="24" height="24" />
            </button>
          )}
          <button
            className="menu-toggle"
            data-ix="HD-04"
            type="button"
            aria-label="메뉴"
            aria-controls="main-menu"
            aria-expanded={menuOpen}
            onClick={() => onMenuChange(!menuOpen)}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
