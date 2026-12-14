import React from 'react';
import { bookHref } from '../hooks.js';

export default function BookCard({ book, ix }) {
  return (
    <article className="book-card">
      <a href={bookHref(book.id)} data-ix={ix}>
        <div className="book-card__cover">
          <img src={book.cover} alt={`${book.title} 표지`} />
        </div>
        <div className="book-card__body">
          <div className="book-card__info">
            <span className="book-card__author">{book.author}</span>
            <h3>{book.title}</h3>
            <p>{book.description}</p>
          </div>
          <span className="link-strong">한 줄과 곡 보기 →</span>
        </div>
      </a>
    </article>
  );
}
