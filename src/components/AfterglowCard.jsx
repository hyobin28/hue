import React from 'react';
import { MusicIcon } from './icons.jsx';

// 카드 외부 배경 톤. 순번으로만 정해서(감정·장르와 무관) 새로고침해도 같습니다.
// 여섯 색이 차례로 돌기 때문에 연속한 카드가 같은 색이 되지 않고, 따뜻한 색과 차가운 색이 번갈아 나오도록 순서를 잡았어요.
export const AFTERGLOW_TONES = ['olive', 'blue', 'peach', 'lavender', 'yellow', 'rose'];
export const toneAt = (index) => AFTERGLOW_TONES[index % AFTERGLOW_TONES.length];

const sameYear = (date) => date.getFullYear() === new Date().getFullYear();

// 등록 시각 → "12월 14일" (올해가 아니면 연도 포함)
export function formatDate(iso) {
  const date = new Date(iso);
  const text = date.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });
  return sameYear(date) ? text : `${date.getFullYear()}년 ${text}`;
}

// 한 사람의 한 줄 + 함께 남긴 곡 카드
// onMore: "다른 여운 보기" 연결 지점 (상세 페이지 연결은 아직 하지 않아요)
// tags, reason: YOUR HUE 추천 결과에서만 쓰는 선택 값입니다. quote가 없으면 감상 영역은 나타나지 않아요.
// href: 있으면 표지와 제목이 책 상세로 가는 링크가 됩니다(YOUR HUE 추천 결과).
export default function AfterglowCard({ item, tone, onMore, inert, tags, reason, href }) {
  const { book, nickname, createdAt, quote, song } = item;
  return (
    <article className={`afterglow afterglow--${tone}`} inert={inert}>
      <header className="afterglow__book">
        {href ? (
          <a className="afterglow__book-link" href={href} data-ix="HM-16">
            <img src={book.cover} alt="" width="48" height="68" loading="lazy" />
            <div>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
            </div>
          </a>
        ) : (
          <>
            <img src={book.cover} alt="" width="48" height="68" loading="lazy" />
            <div>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
            </div>
          </>
        )}
      </header>

      {reason && (
        <div className="afterglow__reason">
          <p>{reason}</p>
          {tags?.length > 0 && (
            <ul aria-label="맞는 취향">
              {tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          )}
        </div>
      )}

      {quote && (
      <div className="afterglow__body">
        <span className="afterglow__mark" aria-hidden="true">“</span>
        <blockquote>{quote}</blockquote>
        <span className="afterglow__mark afterglow__mark--end" aria-hidden="true">”</span>
        <p className="afterglow__meta">
          <span>{nickname ?? '예시 감상'}</span>
          {createdAt && <time dateTime={createdAt}>{formatDate(createdAt)}</time>}
        </p>
        {song && (
          <div className="afterglow__song">
            <span className="afterglow__art" aria-hidden="true"><MusicIcon size={20} /></span>
            <div className="afterglow__song-info">
              <strong>{song.title}</strong>
              <span>{song.artist}</span>
            </div>
            <button className="music__play" type="button" data-ix="HM-10" aria-label={`${song.title} 곡 듣기`}>
              ▶ 곡 듣기
            </button>
          </div>
        )}
      </div>
      )}

      <button className="btn btn--outline afterglow__more" type="button" data-ix="HM-06" onClick={onMore}>
        다른 여운 보기
      </button>
    </article>
  );
}
