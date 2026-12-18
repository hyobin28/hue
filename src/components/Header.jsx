import React, { useEffect, useRef, useState } from 'react';
import searchIcon from '../../assets/icon-search.svg';
import SearchBar from './SearchBar.jsx';

export default function Header({ isDetail, query, onQueryChange, onSearch, menuOpen, onMenuChange }) {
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
