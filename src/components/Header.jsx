import React from 'react';
import searchIcon from '../../assets/icon-search.svg';
import SearchBar from './SearchBar.jsx';

export default function Header({ isDetail, query, onQueryChange, onSearch, menuOpen, onMenuChange }) {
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
          className="header__search-form"
          ix="HD-03"
          label="상단 책 검색"
          value={query}
          onChange={onQueryChange}
          onSearch={onSearch}
        />
        <div className="header__actions">
          {!isDetail && (
            <a className="header__search" href="#books" aria-label="책 검색" data-ix="HD-05">
              <img src={searchIcon} alt="" width="24" height="24" />
            </a>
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
