import React from 'react';
import { ArrowIcon } from './icons.jsx';

// 원형 이전/다음 페이지네이션 (BESTSELLERS · AFTERGLOWS 공통)
// label은 버튼 이름에 쓰입니다. 예: "이전 책" / "다음 책"
export default function Pager({ current, pages, onChange, label, ix }) {
  if (pages <= 1) return null;
  return (
    <div className="pager" data-ix={ix}>
      <button
        className="pager__btn"
        type="button"
        aria-label={`이전 ${label}`}
        disabled={current === 0}
        onClick={() => onChange(current - 1)}
      >
        <ArrowIcon direction="prev" />
      </button>
      <span className="pager__text" aria-live="polite">
        {current + 1} / {pages}
      </span>
      <button
        className="pager__btn"
        type="button"
        aria-label={`다음 ${label}`}
        disabled={current === pages - 1}
        onClick={() => onChange(current + 1)}
      >
        <ArrowIcon />
      </button>
    </div>
  );
}
