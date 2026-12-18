import React, { useEffect, useRef, useState } from 'react';
import { books, genres as bookGenres, featuredBook, readerPicks } from '../books.js';
import { bookHref, useMediaQuery } from '../hooks.js';
import arrowIcon from '../../assets/icon-arrow.svg';
import heroDesktop from '../../assets/hero-desktop.jpg';
import heroMobile from '../../assets/hero-mobile.png';
import storeDesktop from '../../assets/store.jpg';
import storeMobile from '../../assets/store-mobile.png';
import Chip from '../components/Chip.jsx';
import BestsellerCard from '../components/BestsellerCard.jsx';
import { ArrowIcon } from '../components/icons.jsx';
import MusicCard from '../components/MusicCard.jsx';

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

// 베스트셀러: 5권씩 넘겨보는 캐러셀 (태블릿 폭에서는 2권씩, 모바일은 2열 × 2줄로 4권씩)
// 장르 칩과 헤더 검색(query)이 함께 적용됩니다. 순위는 선택한 장르 안에서 1위부터 다시 매깁니다.
function Bestsellers({ query, savedReviews, onReset, sectionRef }) {
  const wide = useMediaQuery('(min-width: 1281px)');
  const compact = useMediaQuery('(max-width: 600px)');
  const pageSize = compact ? 4 : wide ? 5 : 2;
  const [genre, setGenre] = useState(ALL);
  const [page, setPage] = useState(0);

  const genres = [ALL, ...bookGenres];
  const term = query.trim().normalize().toLowerCase();
  // 순위는 선택한 장르 안에서 1위부터 다시 매깁니다. 검색은 순위를 바꾸지 않아요.
  const matches = books
    .filter((book) => genre === ALL || book.genre === genre)
    .map((book, index) => ({ book, rank: index + 1 }))
    .filter(({ book }) => `${book.title} ${book.author} ${book.publisher ?? ''}`.normalize().toLowerCase().includes(term));
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const current = Math.min(page, pages - 1);
  const visible = matches.slice(current * pageSize, current * pageSize + pageSize);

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
      <div className="container section__inner books">
        <div className="books__head">
          <h2 className="books__title" id="books-title" lang="en">BESTSELLERS</h2>
          <div className="books__sub">
            <p>많은 사람이 읽은 책에는 어떤 여운이 남아 있을까요?</p>
            <button className="books__all" data-ix="HM-03" type="button" onClick={reset}>
              <span>전체 보기</span>
              <ArrowIcon />
            </button>
          </div>
        </div>
        <div className="books__filterbar">
          <div className="chips" data-ix="HM-09" role="group" aria-label="장르 선택">
            {genres.map((name) => (
              <Chip key={name} active={genre === name} onClick={() => selectGenre(name)}>{name}</Chip>
            ))}
          </div>
          <p className="books__status" role="status">{filtering && status}</p>
        </div>
        <div className="rank-row">
          {visible.map(({ book, rank }) => {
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
        {pages > 1 && (
          <div className="pager" data-ix="HM-04">
            <button
              className="pager__btn"
              type="button"
              aria-label="이전 책"
              disabled={current === 0}
              onClick={() => setPage(current - 1)}
            >
              <ArrowIcon direction="prev" />
            </button>
            <span className="pager__text" aria-live="polite">
              {current + 1} / {pages}
            </span>
            <button
              className="pager__btn"
              type="button"
              aria-label="다음 책"
              disabled={current === pages - 1}
              onClick={() => setPage(current + 1)}
            >
              <ArrowIcon />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function ReaderReviews() {
  return (
    <section className="section section--plain" id="readers">
      <div className="container section__inner">
        <div className="section__head">
          <h2>휴에 남은 여운</h2>
          <p>책을 덮고 남은 한 줄과, 그때 떠오른 곡을 만나보세요.</p>
        </div>
        <div className="review-grid">
          {readerPicks.map((book) => {
            const [review] = book.reviews;
            return (
              <article className="review-card" key={book.id}>
                <p className="review-card__book">{book.title}</p>
                <blockquote>“{review.quote}”</blockquote>
                {review.song && <MusicCard song={review.song} />}
                <a className="link-underline" href={bookHref(book.id)} data-ix="HM-06">이 책의 한 줄 더 보기 →</a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TodaysBook() {
  const book = featuredBook;
  return (
    <section className="section section--alt" id="today">
      <div className="container section__inner">
        <div className="section__head section__head--between">
          <div>
            <h2>오늘의 책</h2>
            <p>같은 책을 읽은 사람들이 남긴 감상입니다.</p>
          </div>
          <a className="link-underline" href="#books" data-ix="HM-08">책 목록으로 ↑</a>
        </div>
        <div className="today">
          <aside className="today__aside" aria-label="오늘의 책" data-ix="HM-07">
            <a className="today__cover" href={bookHref(book.id)} aria-label={`${book.title} 보러 가기`}>
              <img src={book.cover} alt={`${book.title} 표지`} />
            </a>
            <div className="today__info">
              <p>{book.author}</p>
              <h3><a href={bookHref(book.id)}>{book.title}</a></h3>
            </div>
            <a className="btn btn--primary" href={bookHref(book.id)}>
              책 둘러보기
              <img src={arrowIcon} alt="" width="20" height="20" />
            </a>
          </aside>
          <div className="today__list">
            <h3>독자들의 한 줄</h3>
            {book.reviews.filter((review) => !review.spoiler).slice(0, 3).map((review) => (
              <article className="line-card" key={review.id}>
                <blockquote>“{review.quote}”</blockquote>
                {review.song && <MusicCard song={review.song} />}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Store() {
  return (
    <section className="section section--plain" id="store">
      <div className="container section__inner">
        <div className="section__head">
          <h2>휴 서점에서 머무는 시간</h2>
          <p>책 옆에서 한 줄을 읽고, 곡을 듣는 공간</p>
        </div>
        <div className="store">
          <figure className="store__figure">
            <picture>
              <source media="(max-width: 600px)" srcSet={storeMobile} />
              <img src={storeDesktop} alt="휴 서점에서 책과 함께 음악을 들을 수 있는 자리" />
            </picture>
          </figure>
          <div className="store__card">
            <p className="store__meta">매장 이용 안내</p>
            <h3>서가에서 골라, 자리에서 듣기</h3>
            <ol className="store__steps">
              <li>진열대에서 마음에 드는 책을 골라보세요.</li>
              <li>휴대폰으로 책 띠지의 QR을 찍어보세요.</li>
              <li>독자의 한 줄을 읽고, 함께 남긴 곡부터 책별 플레이리스트를 들어보세요.</li>
            </ol>
            <p className="store__desc">
              매장에서 만난 책, 집에서도 다시 들어보세요.<br />
              책의 QR을 스캔하면 그 책의 감상과 곡을 다시 만날 수 있어요.
            </p>
            <p className="store__visit">방문 안내 (예시) · 서울 성동구 성수동 · 화–일 12:00–20:00</p>
          </div>
        </div>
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
      <ReaderReviews />
      <TodaysBook />
      <Store />
    </main>
  );
}
