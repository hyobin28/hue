import React, { useState } from 'react';

export const NO_AUDIO = '예시 곡입니다. 재생할 음원이 연결되어 있지 않아요.';

// 곡 정보 카드. 음원은 연결되어 있지 않아서 "곡 듣기"를 누르면 안내 문구만 보여줍니다.
export default function MusicCard({ song, block = false }) {
  const [notice, setNotice] = useState(false);

  return (
    <div className={block ? 'music music--block' : 'music'}>
      <div className="music__info">
        <span className="music__label">함께 남긴 곡</span>
        <strong className="music__title">{song.title}</strong>
        <strong className="music__artist">{song.artist}</strong>
      </div>
      <button className="music__play" data-ix="SH-01" type="button" onClick={() => setNotice((open) => !open)} aria-expanded={notice}>
        ▶ 곡 듣기
      </button>
      {notice && <p className="music__notice" role="status">{NO_AUDIO}</p>}
    </div>
  );
}
