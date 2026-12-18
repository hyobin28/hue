import React from 'react';

// 필터 칩 · 책 상세의 "곡이 있는 한 줄"과 홈의 장르 필터가 함께 씁니다.
export default function Chip({ active = false, children, ...props }) {
  return (
    <button className={active ? 'chip chip--active' : 'chip'} type="button" aria-pressed={active} {...props}>
      {children}
    </button>
  );
}
