import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <a className="logo" href="#top" aria-label="HUE 홈">HUE</a>
        <nav className="footer__nav" aria-label="하단 메뉴" data-ix="FT-01">
          <a href="#books">책 둘러보기</a>
          <a href="#store">휴 서점</a>
          <a href="#top">맨 위로 ↑</a>
        </nav>
      </div>
    </footer>
  );
}
