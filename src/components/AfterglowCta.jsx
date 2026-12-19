import React from 'react';
import { ArrowIcon } from './icons.jsx';

// 여운 카드 11개 뒤에 놓이는 "전체 보기" 유도 카드. 크기는 일반 카드와 같습니다.
// onViewAll: 전체 보기 페이지가 생기면 여기에 연결합니다. (지금은 이동하지 않아요)
export default function AfterglowCta({ onViewAll, inert }) {
  return (
    <article className="afterglow afterglow--cta" inert={inert}>
      <div className="afterglow__cta-text">
        <h3>아직 만나지 못한 여운들</h3>
        <p>더 많은 한 줄과 음악을 만나보세요.</p>
      </div>
      <button className="afterglow__cta-btn" type="button" data-ix="HM-11" onClick={onViewAll}>
        <span>전체 보기</span>
        <ArrowIcon />
      </button>
    </article>
  );
}
