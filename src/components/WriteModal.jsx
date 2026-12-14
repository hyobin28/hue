import React, { useEffect, useRef } from 'react';
import closeIcon from '../../assets/icon-close.svg';

// Modal/이 책을 읽고 무엇이 남았나요?
export default function WriteModal({ book, open, onClose, onSubmit }) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      dialog.showModal();
      document.getElementById('modal-line').focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const quote = String(fields.get('quote')).trim();
    const title = String(fields.get('song')).trim();
    const artist = String(fields.get('artist')).trim();

    if (!quote) {
      form.elements.namedItem('quote').setCustomValidity('한 줄 감상을 입력해주세요.');
      form.reportValidity();
      return;
    }

    onSubmit({ quote, song: title ? { title, artist } : undefined });
    form.reset();
  }

  return (
    <dialog
      className="write"
      data-ix="MD-01"
      ref={dialogRef}
      aria-labelledby="write-title"
      onClose={() => {
        formRef.current?.reset();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button className="write__close" data-ix="MD-02" type="button" aria-label="닫기" onClick={onClose}>
        <img src={closeIcon} alt="" width="24" height="24" />
      </button>
      <div className="write__inner">
        <div className="write__intro">
          <h2 id="write-title">이 책을 읽고<br />무엇이 남았나요?</h2>
          <p>마음에 남은 장면이나 기분을 한 줄로 남겨주세요.</p>
          <span className="write__example-label">작성 예시</span>
          <p className="write__example">“마지막 장을 덮고 나니 오래된 친구에게 연락하고 싶어졌어요.”</p>
        </div>
        <form className="form" data-ix="MD-03" ref={formRef} onSubmit={submit}>
          <p className="form__book">{book.title}</p>
          <label htmlFor="modal-line">한 줄 감상</label>
          <textarea
            id="modal-line"
            name="quote"
            rows={3}
            required
            onInput={(event) => event.currentTarget.setCustomValidity('')}
          />
          <label htmlFor="modal-song">함께 떠오른 곡 <span>· 선택</span></label>
          <input id="modal-song" name="song" type="text" placeholder="곡 제목" />
          <label htmlFor="modal-artist">아티스트 <span>· 선택</span></label>
          <input id="modal-artist" name="artist" type="text" placeholder="아티스트 이름" />
          <div className="form__actions">
            <button className="btn btn--dark" type="submit">한 줄 남기기</button>
            <p>작성한 감상은 이 미리보기에서 확인할 수 있어요.</p>
          </div>
        </form>
      </div>
    </dialog>
  );
}
