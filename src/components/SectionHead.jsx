import React from 'react';

// 홈의 Oversized 섹션 제목 영역 (BESTSELLERS · AFTERGLOWS 공통)
// children은 서브 카피 오른쪽 끝에 놓이는 액션(예: 전체 보기)입니다.
export default function SectionHead({ id, title, description, children }) {
  return (
    <div className="display-head">
      <h2 className="display-head__title" id={id} lang="en">{title}</h2>
      <div className="display-head__sub">
        <p>{description}</p>
        {children}
      </div>
    </div>
  );
}
