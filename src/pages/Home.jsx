import React, { useEffect, useRef, useState } from 'react';
import { books, genres as bookGenres, matchesQuery, normalizeQuery } from '../books.js';
import { afterglowFeed } from '../data/afterglows.js';
import { useMediaQuery } from '../hooks.js';
import arrowIcon from '../../assets/icon-arrow.svg';
import heroDesktop from '../../assets/hero-desktop.jpg';
import heroMobile from '../../assets/hero-mobile.png';
import Chip from '../components/Chip.jsx';
import BestsellerCard from '../components/BestsellerCard.jsx';
import { ArrowIcon } from '../components/icons.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Pager from '../components/Pager.jsx';
import AfterglowCard, { toneAt } from '../components/AfterglowCard.jsx';
import AfterglowCta from '../components/AfterglowCta.jsx';
import YourHue from '../components/YourHue.jsx';
import VisitHue from '../components/VisitHue.jsx';

function Hero() {
  return (
    <section className="hero container">
      <div className="hero__text">
        <h1>같은 책을 읽고,<br />서로 다른 여운을 듣다.</h1>
        <p>책을 읽고 남은 한 줄과 떠오른 음악을 나누는<br />독립서점, 휴.</p>
        <a className="btn btn--primary" href="#books" data-ix="HM-01">
          책 둘러보기
          <img src={arrowIcon} alt="" width="20" height="20" />
        </a>
      </div>
      <figure className="hero__figure">
        <picture>
          <source media="(max-width: 600px)" srcSet={heroMobile} />
          <img src={heroDesktop} alt="오후 햇빛이 책장과 나무 테이블에 드는 휴 서점" />
        </picture>
      </figure>
    </section>
  );
}

const ALL = '전체';
const TOP_RANK = 20;

// 베스트셀러: 5권씩 넘겨보는 캐러셀 (태블릿 폭에서는 2권씩, 모바일은 2열 × 2줄로 4권씩)
// 장르 칩과 헤더 검색(query)이 함께 적용됩니다. 순위는 선택한 장르 안에서 1위부터 다시 매깁니다.
function Bestsellers({ query, savedReviews, onReset, sectionRef }) {
  const wide = useMediaQuery('(min-width: 1281px)');
  const compact = useMediaQuery('(max-width: 600px)');
  const pageSize = compact ? 4 : wide ? 5 : 2;
  const [genre, setGenre] = useState(ALL);
  const [page, setPage] = useState(0);

  const genres = [ALL, ...bookGenres];
  const term = normalizeQuery(query);
  // 순위는 선택한 장르 안에서 1위부터 다시 매깁니다. 검색은 순위를 바꾸지 않아요.
  // 둘러볼 때는 각 섹션 20위까지만 보여주고, 검색할 때는 20위 밖의 책도 찾을 수 있게 전체에서 찾습니다.
  const matches = books
    .filter((book) => genre === ALL || book.genre === genre)
    .map((book, index) => ({ book, rank: index + 1 }))
    .filter(({ rank }) => Boolean(term) || rank <= TOP_RANK)
    .filter(({ book }) => matchesQuery(book, term));
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const current = Math.min(page, pages - 1);
  // 페이지 단위로 묶어 한 줄 트랙에 모두 놓고 옆으로 밀어서 넘깁니다 (AFTERGLOWS와 같은 방식)
  const groups = Array.from({ length: pages }, (_, index) => matches.slice(index * pageSize, (index + 1) * pageSize));

  useEffect(() => setPage(0), [query]);

  function selectGenre(next) {
    setGenre(next);
    setPage(0);
  }

  function reset() {
    onReset();
    setGenre(ALL);
    setPage(0);
  }

  const filtering = Boolean(term) || genre !== ALL;
  const status = matches.length
    ? `${matches.length}권을 찾았어요.`
    : '맞는 책을 아직 찾지 못했어요. 전체 보기에서 다른 책도 만나보세요.';

  return (
    <section className="section" id="books" ref={sectionRef} aria-labelledby="books-title">
      <div className="container section__inner section__inner--display">
        <SectionHead id="books-title" title="BESTSELLERS" description="많은 사람이 읽은 책에는 어떤 여운이 남아 있을까요?">
          <button className="books__all" data-ix="HM-03" type="button" onClick={reset}>
            <span>전체 보기</span>
            <ArrowIcon />
          </button>
        </SectionHead>
        <div className="books__filterbar">
          <div className="chips" data-ix="HM-09" role="group" aria-label="장르 선택">
            {genres.map((name) => (
              <Chip key={name} active={genre === name} onClick={() => selectGenre(name)}>{name}</Chip>
            ))}
          </div>
          <p className="books__status" role="status">{filtering && status}</p>
        </div>
        <div className="rank-viewport">
          <div className="rank-track" key={`${genre}|${term}`} style={{ '--page': current }}>
            {groups.map((group, index) => (
              <div className="rank-row" key={index} inert={index !== current}>
                {group.map(({ book, rank }) => {
                  const reviews = [...(savedReviews[book.id] ?? []), ...book.reviews];
                  return (
                    <BestsellerCard
                      key={book.id}
                      book={book}
                      rank={rank}
                      reviewCount={reviews.length}
                      songCount={reviews.filter((review) => review.song).length}
                      ix="HM-05"
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <Pager current={current} pages={pages} onChange={setPage} label="책" ix="HM-04" />
      </div>
    </section>
  );
}

// AFTERGLOWS: 독자 한 사람의 한 줄과 곡을 카드 하나로 보여주는 캐러셀 (데스크톱 3장, 태블릿 2장, 모바일 1장)
// 최신 여운 11개 뒤에 "전체 보기" 유도 카드가 붙습니다.
const AFTERGLOW_LIMIT = 11;

function Afterglows() {
  const wide = useMediaQuery('(min-width: 1281px)');
  const compact = useMediaQuery('(max-width: 600px)');
  const pageSize = compact ? 1 : wide ? 3 : 2;
  const [page, setPage] = useState(0);

  const feed = afterglowFeed(AFTERGLOW_LIMIT);
  const slots = [...feed, { cta: true }];
  const pages = Math.ceil(slots.length / pageSize);
  const current = Math.min(page, pages - 1);
  const first = current * pageSize;

  // 상세 페이지 · 전체 보기 페이지는 아직 없어서 연결하지 않습니다. 생기면 여기서 이동을 붙이세요.
  const openBook = () => {};
  const openAll = () => {};

  return (
    <section className="section section--plain" id="readers" aria-labelledby="afterglows-title">
      <div className="container section__inner section__inner--display">
        <SectionHead id="afterglows-title" title="AFTERGLOWS" description="당신이 읽은 책은 다른 사람에게 어떻게 남았을까요?" />
        {/* 모든 카드를 한 줄 트랙에 두고 옆으로 넘깁니다. 가장 큰 카드를 기준으로 높이가 정해져서 페이지를 넘겨도 높이가 바뀌지 않아요. */}
        <div className="afterglow-viewport">
          <div className="afterglow-row" style={{ '--per': pageSize, '--page': current }}>
            {slots.map((slot, index) => {
              const shown = index >= first && index < first + pageSize;
              return slot.cta
                ? <AfterglowCta key="cta" onViewAll={openAll} inert={!shown} />
                : <AfterglowCard key={slot.id} item={slot} tone={toneAt(index)} onMore={openBook} inert={!shown} />;
            })}
          </div>
        </div>
        <Pager current={current} pages={pages} onChange={setPage} label="여운" ix="HM-12" />
      </div>
    </section>
  );
}

export default function Home({ query, savedReviews, onReset }) {
  const shelfRef = useRef(null);

  return (
    <main>
      <Hero />
      <Bestsellers query={query} savedReviews={savedReviews} onReset={onReset} sectionRef={shelfRef} />
      <Afterglows />
      <YourHue />
      <VisitHue />
    </main>
  );
}
