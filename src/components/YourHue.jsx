import React, { useEffect, useRef, useState } from 'react';
import { afterglowsOfBook } from '../data/afterglows.js';
import { bookHref } from '../hooks.js';
import { EMPTY_PICKS, TASTE_GROUPS, isDecided, recommend, reasonOf, summaryParts, toggleMulti } from '../data/tastes.js';
import Chip from './Chip.jsx';
import SectionHead from './SectionHead.jsx';
import AfterglowCard, { toneAt } from './AfterglowCard.jsx';

// 추천 카드에 보여줄 한 줄: 홈의 여운(닉네임·날짜 포함)이 있으면 그것을, 없으면 책 상세의 예시 감상을 씁니다.
function reviewOf(book) {
  const [echo] = afterglowsOfBook(book.id, 1);
  if (echo) return echo;
  const sample = book.reviews.find((review) => !review.spoiler);
  return sample ? { quote: sample.quote, song: sample.song } : {};
}

// YOUR HUE: 네 가지 취향을 고르고, 맞는 책과 그 책에 남은 여운을 만나는 섹션
export default function YourHue() {
  const [picks, setPicks] = useState(EMPTY_PICKS);
  const [result, setResult] = useState(null);   // { items } — 버튼을 눌렀을 때의 추천
  const resultRef = useRef(null);

  // 영역을 정했다는 건 하나라도 골랐거나 '상관없어요'를 골랐다는 뜻입니다.
  const decided = TASTE_GROUPS.filter((group) => isDecided(group, picks));
  const ready = decided.length === TASTE_GROUPS.length;
  const summary = decided.length ? `${decided.length} / ${TASTE_GROUPS.length} 선택` : '아직 고른 취향이 없어요.';
  const details = summaryParts(picks).join(' · ');

  // 같은 칩을 다시 누르면 선택이 풀려요. 표지, 문체는 여러 개를 고를 수 있고, '상관없어요'는 다른 선택과 함께 둘 수 없습니다.
  // 분량, 추천 상황은 하나만 고르고 다른 칩을 누르면 바뀝니다. 선택이 바뀌면 이전 결과는 지워요.
  function toggle(group, optionId) {
    setPicks((previous) => ({
      ...previous,
      [group.id]: group.multi
        ? toggleMulti(previous[group.id], optionId)
        : previous[group.id] === optionId ? null : optionId,
    }));
    setResult(null);
  }

  function reset() {
    setPicks(EMPTY_PICKS);
    setResult(null);
  }

  function discover() {
    setResult({ items: recommend(picks) });
  }

  // 결과가 나오면 결과 제목으로 포커스를 옮겨 스크린 리더가 바로 읽게 합니다.
  useEffect(() => {
    if (result) resultRef.current?.focus({ preventScroll: false });
  }, [result]);

  // 상세 페이지와 전체 보기가 생기면 연결할 자리입니다. 지금은 이동하지 않아요.
  const openBook = () => {};

  return (
    <section className="section section--plain" id="yourhue" aria-labelledby="yourhue-title">
      <div className="container section__inner section__inner--display">
        <SectionHead id="yourhue-title" title="YOUR HUE" description="지금의 당신에게는 어떤 책이 어울릴까요?" />

        <div className="taste-grid">
          {TASTE_GROUPS.map((group) => (
            <div className={`taste afterglow--${group.tone}${group.multi ? ' taste--wide' : ''}`} role="group" aria-labelledby={`taste-${group.id}`} key={group.id}>
              <div className="taste__head">
                <span className="taste__no" aria-hidden="true">{group.no}</span>
                <div>
                  <h3 id={`taste-${group.id}`}>{group.title}</h3>
                  <p>{group.question}</p>
                </div>
              </div>
              <div className={`taste__options${group.id === 'voice' ? ' taste__options--cards' : ''}`}>
                {group.options.map((option) => (
                  <Chip
                    key={option.id}
                    variant={option.example ? 'taste-card' : 'taste'}
                    active={group.multi ? picks[group.id].includes(option.id) : picks[group.id] === option.id}
                    onClick={() => toggle(group, option.id)}
                  >
                    {option.example ? (
                      <>
                        <span className="chip__title">{option.label}</span>
                        <span className="chip__example">{option.example}</span>
                      </>
                    ) : option.label}
                  </Chip>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="yourhue__bar">
          <div className="yourhue__summary">
            <p role="status">{summary}</p>
            {details && <p className="yourhue__picks">{details}</p>}
            {!ready && <p className="yourhue__hint">네 영역을 모두 정하면 책을 발견할 수 있어요.</p>}
          </div>
          <div className="yourhue__actions">
            <button className="btn btn--outline" type="button" data-ix="HM-13" disabled={decided.length === 0} onClick={reset}>
              선택 초기화
            </button>
            <button className="btn btn--primary" type="button" data-ix="HM-14" disabled={!ready} onClick={discover}>
              나의 책 발견하기
            </button>
          </div>
        </div>

        {result && (
          <div className="yourhue__result" data-ix="HM-15">
            <h3 tabIndex={-1} ref={resultRef}>
              {result.items.length ? `고르신 취향에 가까운 책 ${result.items.length}권` : '맞는 책을 아직 찾지 못했어요.'}
            </h3>
            {result.items.length === 0 ? (
              <p className="yourhue__empty">취향을 다시 골라볼까요? 한 가지만 바꿔도 다른 책이 나올 수 있어요.</p>
            ) : (
              <div className="yourhue__grid">
                {result.items.map((entry, index) => (
                  <AfterglowCard
                    key={entry.book.id}
                    item={{ book: entry.book, ...reviewOf(entry.book) }}
                    tone={toneAt(index)}
                    tags={entry.matched.map((match) => match.label)}
                    reason={reasonOf(entry)}
                    onMore={openBook}
                    href={bookHref(entry.book.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
