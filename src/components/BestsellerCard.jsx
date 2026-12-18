import React from 'react';
import { bookHref } from '../hooks.js';
import { CommentIcon, MusicIcon } from './icons.jsx';

// 홈 베스트셀러 카드 · 순위 → 표지 → 제목 → 저자 → 한 줄 감상·음악 개수
export default function BestsellerCard({ book, rank, reviewCount, songCount, ix }) {
  return (
    <article className="rank-card">
      <a href={bookHref(book.id)} data-ix={ix}>
        <span className="rank-card__rank" aria-hidden="true">{String(rank).padStart(2, '0')}</span>
        <span className="sr-only">베스트셀러 {rank}위, </span>
        <span className="rank-card__cover">
          <img src={book.cover} alt="" />
        </span>
        <div className="rank-card__info">
          <h3 className="rank-card__title">{book.title}</h3>
          <span className="rank-card__author">{book.author}</span>
        </div>
        <ul className="rank-card__stats">
          <li>
            <CommentIcon />
            <span aria-hidden="true">{reviewCount}</span>
            <span className="sr-only">한 줄 감상 {reviewCount}개</span>
          </li>
          <li>
            <MusicIcon />
            <span aria-hidden="true">{songCount}</span>
            <span className="sr-only">음악 {songCount}곡</span>
          </li>
        </ul>
      </a>
    </article>
  );
}
