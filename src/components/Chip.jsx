import React from 'react';

// 선택 칩 · 책 상세의 "곡이 있는 한 줄"과 홈의 장르 필터, YOUR HUE의 취향 선택이 함께 씁니다.
// variant="taste": 컬러 영역 위에서 쓰는 Surface/Primary 스타일 (YOUR HUE)
export default function Chip({ active = false, variant, children, ...props }) {
  const className = ['chip', variant && `chip--${variant}`, active && 'chip--active'].filter(Boolean).join(' ');
  return (
    <button className={className} type="button" aria-pressed={active} {...props}>
      {children}
    </button>
  );
}
