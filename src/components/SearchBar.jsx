import React from 'react';
import searchIcon from '../../assets/icon-search.svg';

export default function SearchBar({ id, ix, className = '', label, value, placeholder, onChange, onSearch, inputRef }) {
  return (
    <form
      className={`search ${className}`}
      data-ix={ix}
      role="search"
      aria-label={label}
      onSubmit={(event) => {
        event.preventDefault();
        onSearch?.(value);
      }}
    >
      <input
        ref={inputRef}
        id={id}
        type="search"
        placeholder={placeholder}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <button type="submit" aria-label={label}>
        <img src={searchIcon} alt="" width="24" height="24" />
      </button>
    </form>
  );
}
