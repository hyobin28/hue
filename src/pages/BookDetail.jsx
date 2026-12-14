import React, { useState } from 'react';
import { books } from '../books.js';
import { bookHref } from '../hooks.js';
import BookCard from '../components/BookCard.jsx';
import MusicCard, { NO_AUDIO } from '../components/MusicCard.jsx';

const SONG_FILTER = 'song';
const MAX_LENGTH = 100;

function Chip({ active = false, children, ...props }) {
  return (
    <button className={active ? 'chip chip--active' : 'chip'} type="button" aria-pressed={active} {...props}>
      {children}
    </button>
  );
}

function ReviewCard({ review, latest = false }) {
  const [open, setOpen] = useState(Boolean(review.mine));
  const folded = review.spoiler && !open;
  const meta = review.mine
    ? '내가 남긴 한 줄'
    : review.spoiler ? '독자 · 예시 감상 · 스포일러 포함' : '독자 · 예시 감상';

  return (
    <article className="line-card" id={latest ? 'latest-review' : undefined} tabIndex={latest ? -1 : undefined}>
      <p className="line-card__meta">{meta}</p>
      {folded ? (
        <>
          <blockquote className="line-card__folded">스포일러가 포함된 한 줄이에요.</blockquote>
          <button className="btn btn--text" data-ix="BD-06" type="button" onClick={() => setOpen(true)}>펼쳐보기</button>
        </>
      ) : (
        <>
          <blockquote>“{review.quote}”</blockquote>
          {review.song && <MusicCard song={review.song} />}
          {review.spoiler && (
            <button className="btn btn--text" data-ix="BD-06" type="button" onClick={() => setOpen(false)}>접기</button>
          )}
        </>
      )}
    </article>
  );
}

// 읽은 후 · 내 한 줄 남기기 (페이지 안 양식)
function ComposeForm({ onSubmit }) {
  const [quote, setQuote] = useState('');
  const [spoiler, setSpoiler] = useState(false);
  const [done, setDone] = useState(false);

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const text = quote.trim();
    if (!text) {
      form.elements.namedItem('quote').setCustomValidity('한 줄 감상을 입력해주세요.');
      form.reportValidity();
      return;
    }
    const title = String(fields.get('song')).trim();
    const artist = String(fields.get('artist')).trim();
    onSubmit({ quote: text, spoiler, song: title ? { title, artist } : undefined });
    form.reset();
    setQuote('');
    setSpoiler(false);
    setDone(true);
  }

  return (
    <form className="compose" data-ix="BD-08" onSubmit={submit}>
      <div className="compose__head">
        <h3>내 한 줄 남기기</h3>
        <p>이 책을 읽고 어떤 장면이나 기분이 남았나요?</p>
      </div>
      <textarea
        name="quote"
        aria-label="한 줄 감상"
        placeholder="한 줄로 적어보세요"
        maxLength={MAX_LENGTH}
        value={quote}
        onChange={(event) => {
          event.currentTarget.setCustomValidity('');
          setQuote(event.target.value);
          setDone(false);
        }}
      />
      <div className="compose__meta">
        <label className="check">
          <input type="checkbox" checked={spoiler} onChange={(event) => setSpoiler(event.target.checked)} />
          <span>내용 일부 포함 (스포일러)</span>
        </label>
        <span className="compose__count">{quote.length} / {MAX_LENGTH}</span>
      </div>
      <div className="compose__song">
        <input name="song" type="text" placeholder="곡명 (선택)" aria-label="곡명 (선택)" />
        <input name="artist" type="text" placeholder="아티스트 (선택)" aria-label="아티스트 (선택)" />
      </div>
      <div className="compose__actions">
        <p role="status">{done ? '한 줄을 남겼어요. 아래 목록 맨 위에서 확인해보세요.' : '곡은 선택이에요. 한 줄부터 시작할 수 있어요.'}</p>
        <button className="btn btn--primary" type="submit">남기기</button>
      </div>
    </form>
  );
}

export default function BookDetail({ book, read, reviews, onWrite, onSubmit }) {
  const [filter, setFilter] = useState('all');
  const [buyNotice, setBuyNotice] = useState(false);
  const [listenNotice, setListenNotice] = useState(false);

  const visible = reviews
    .filter((review) => read || !review.spoiler)
    .filter((review) => filter !== SONG_FILTER || review.song);
  const playlist = reviews.filter((review) => review.song && !review.spoiler).slice(0, 3);
  const others = books.filter((other) => other.id !== book.id);

  const writeButton = (variant) => (
    <button className={`btn btn--${variant}`} data-ix="BD-04" type="button" onClick={onWrite}>내 한 줄 남기기</button>
  );
  const buyButton = (variant) => (
    <button className={`btn btn--${variant}`} data-ix="BD-03" type="button" onClick={() => setBuyNotice((open) => !open)} aria-expanded={buyNotice}>
      구매하러 가기
    </button>
  );

  return (
    <main className="detail container">
      <a className="detail__back" href="#books" data-ix="BD-01">← 책 둘러보기</a>

      <section className="detail__top" aria-label="책 정보">
        <div className="detail__cover">
          <img src={book.cover} alt={`${book.title} 표지`} />
        </div>
        <div className="detail__info">
          <p className="detail__author">{book.author}</p>
          <h1 id="book-title" tabIndex={-1}>{book.title}</h1>

          <div className="detail__group">
            <p className="detail__label">이 책에 남은 여운 · 예시</p>
            <ul className="chips">
              {book.keywords.map((keyword) => (
                <li key={keyword}><span className="chip">{keyword}</span></li>
              ))}
            </ul>
          </div>

          <div className="detail__group">
            <p className="detail__question" id="read-question">이 책을 읽으셨나요?</p>
            <div className="seg" data-ix="BD-02" role="group" aria-labelledby="read-question">
              <a href={bookHref(book.id)} className={read ? 'seg__item' : 'seg__item seg__item--on'} aria-current={read ? undefined : 'true'}>
                아직 읽지 않았어요
              </a>
              <a href={bookHref(book.id, true)} className={read ? 'seg__item seg__item--on' : 'seg__item'} aria-current={read ? 'true' : undefined}>
                읽었어요
              </a>
            </div>
          </div>

          {book.price && (
            <p className="detail__price">
              <span>종이책 정가</span>
              <strong>{book.price}</strong>
            </p>
          )}

          <div className="detail__cta">
            {read ? <>{writeButton('primary')}{buyButton('outline')}</> : <>{buyButton('primary')}{writeButton('outline')}</>}
          </div>
          {buyNotice && <p className="notice" role="status">예시 서점이에요. 구매 링크가 연결되어 있지 않아요.</p>}
        </div>
      </section>

      <div className="detail__content">
        <section className="detail__reviews" aria-labelledby="reviews-title">
          <div className="head">
            <h2 id="reviews-title">독자들의 한 줄</h2>
            <p>
              같은 책을 읽은 사람들이 남긴 감상이에요.{' '}
              {read ? '스포일러가 포함된 한 줄은 접혀 있어요.' : '스포일러는 빼고 보여드려요.'}
            </p>
          </div>

          <div className="chips" data-ix="BD-05" role="group" aria-label="한 줄 보기 방식">
            <Chip active={filter === 'all'} onClick={() => setFilter('all')}>전체</Chip>
            <Chip active={filter === SONG_FILTER} onClick={() => setFilter(SONG_FILTER)}>곡이 있는 한 줄</Chip>
          </div>

          {read && <ComposeForm onSubmit={onSubmit} />}

          <div className="reader-lines">
            {visible.length === 0 && <p className="reader-lines__empty">곡이 있는 한 줄이 아직 없어요.</p>}
            {visible.map((review, index) => (
              <ReviewCard
                key={review.id}
                review={review}
                latest={review.mine && index === 0}
              />
            ))}
          </div>

          {!read && (
            <div className="callout">
              <div>
                <h3>이미 읽으셨다면, 내 한 줄을 남겨보세요</h3>
                <p>곡은 선택이에요. 한 줄부터 시작할 수 있어요.</p>
              </div>
              <button className="btn btn--primary" data-ix="BD-04" type="button" onClick={onWrite}>내 한 줄 남기기</button>
            </div>
          )}
        </section>

        <aside className="detail__side">
          {playlist.length > 0 && (
            <section className="playlist" aria-labelledby="playlist-title">
              <div>
                <h3 id="playlist-title">이 책의 플레이리스트</h3>
                <p>같은 책을 읽은 사람들이 남긴 곡</p>
              </div>
              {playlist.map((review) => <MusicCard key={review.id} song={review.song} block />)}
              <button className="btn btn--outline" data-ix="BD-07" type="button" onClick={() => setListenNotice((open) => !open)} aria-expanded={listenNotice}>
                전체 듣기
              </button>
              {listenNotice && <p className="notice" role="status">{NO_AUDIO}</p>}
            </section>
          )}
          <section className="tip">
            <h3>매장에서도 들을 수 있어요</h3>
            <p>책 옆의 QR을 스캔하면 이 페이지로 이어져요. 청음 스테이션에서는 책별 플레이리스트를 들을 수 있어요.</p>
          </section>
        </aside>
      </div>

      <section className="others" aria-labelledby="others-title">
        <div className="head">
          <h2 id="others-title">다른 큐레이션 둘러보기</h2>
          <p>느낌이 맞지 않았다면, 다른 책의 한 줄과 곡도 만나보세요.</p>
        </div>
        <div className="book-row">
          {others.map((other) => <BookCard key={other.id} book={other} ix="BD-09" />)}
        </div>
      </section>
    </main>
  );
}
