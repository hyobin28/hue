import React, { useId, useState } from 'react';
import searchIcon from '../../assets/icon-search.svg';

// 검색어와 겹치는 글자를 굵게 보여줍니다.
function Highlight({ text, term }) {
  const at = term ? text.normalize().toLowerCase().indexOf(term) : -1;
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <strong>{text.slice(at, at + term.length)}</strong>
      {text.slice(at + term.length)}
    </>
  );
}

// suggestions: [{ id, title, sub }] 입력하는 동안 아래에 보이는 후보 목록
// onPick(id): 후보를 골랐을 때 (클릭, 방향키 + Enter)
export default function SearchBar({
  id, ix, className = '', label, value, placeholder, onChange, onSearch, inputRef,
  suggestions = [], term = '', onPick,
}) {
  const listId = useId();
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const open = focused && suggestions.length > 0;

  function pick(item) {
    setActive(-1);
    setFocused(false);
    onPick?.(item.id);
  }

  function onKeyDown(event) {
    if (event.key === 'Escape') {
      setFocused(false);
      setActive(-1);
      return;
    }
    if (!suggestions.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setFocused(true);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      // -1(선택 없음)을 한 칸으로 두고 위아래로 돌아가며 이동합니다.
      setActive((current) => {
        const slots = suggestions.length + 1;
        return ((current + 1 + step + slots) % slots) - 1;
      });
    } else if (event.key === 'Enter' && open && active >= 0) {
      event.preventDefault();
      pick(suggestions[active]);
    }
  }

  return (
    <form
      className={`search ${className}`}
      data-ix={ix}
      role="search"
      aria-label={label}
      onSubmit={(event) => {
        event.preventDefault();
        setFocused(false);
        onSearch?.(value);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <input
        ref={inputRef}
        id={id}
        type="search"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        autoComplete="off"
        placeholder={placeholder}
        aria-label={label}
        value={value}
        onFocus={() => setFocused(true)}
        onChange={(event) => {
          setFocused(true);
          setActive(-1);
          onChange(event.target.value);
        }}
        onKeyDown={onKeyDown}
      />
      <button type="submit" aria-label={label}>
        <img src={searchIcon} alt="" width="24" height="24" />
      </button>
      {open && (
        <ul className="suggest" id={listId} role="listbox" aria-label="검색 후보">
          {suggestions.map((item, index) => (
            <li
              key={item.id}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === active}
              className={index === active ? 'suggest__item suggest__item--active' : 'suggest__item'}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => pick(item)}
              onMouseEnter={() => setActive(index)}
            >
              <span className="suggest__title"><Highlight text={item.title} term={term} /></span>
              <span className="suggest__sub">{item.sub}</span>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
