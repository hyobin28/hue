import React from 'react';
import visitHero from '../../assets/hero.png';
import visitExperience from '../../assets/experience.png';
import { ArrowIcon } from './icons.jsx';
import SectionHead from './SectionHead.jsx';

// VISIT HUE: 오프라인 서점에서 이어지는 경험을 사진 두 장과 세 장면으로 보여주는 홈의 마지막 섹션.
// - 방문자는 개인 휴대폰으로 띠지의 QR을 스캔합니다. 매장 공용 기기를 쓰는 것처럼 쓰지 않아요.
// - 주소, 연락처, 운영시간은 확정되기 전이라 넣지 않았습니다.
// - id="store"는 헤더와 푸터의 링크(공간 안내)가 가리키는 자리라 그대로 둡니다.
export default function VisitHue() {
  // 공간 둘러보기 페이지가 생기면 여기에 연결합니다. (지금은 이동하지 않아요)
  const openSpace = () => {};

  return (
    <section className="section section--plain" id="store" aria-labelledby="visit-title">
      <div className="container section__inner section__inner--display">
        <SectionHead id="visit-title" title="VISIT HUE" description="책과 음악 사이, 잠시 머무는 공간." />

        <div className="visit">
          <figure className="visit__figure visit__figure--space">
            <img
              src={visitHero}
              width="821"
              height="526"
              alt="원목 서가가 이어지는 휴 서점 내부. 큰 창으로 햇살이 들고 창가에 긴 테이블이 놓여 있다."
            />
          </figure>

          <div className="visit__step visit__step--shelf">
            <span className="visit__no" aria-hidden="true">01</span>
            <h3>마음이 가는 책을 발견하다</h3>
            <p>서가를 천천히 둘러보세요.<br />눈길이 가는 표지와 마음에 닿는 문장 사이에서 당신의 다음 책을 만나보세요.</p>
          </div>

          <figure className="visit__figure visit__figure--scan">
            <img
              src={visitExperience}
              width="1448"
              height="1086"
              loading="lazy"
              alt="책 띠지의 QR을 휴대폰으로 스캔하는 모습. 옆에 펼친 책과 헤드폰이 놓여 있다."
            />
          </figure>

          <div className="visit__step visit__step--scan">
            <span className="visit__no" aria-hidden="true">02</span>
            <h3>책에 남겨진 여운을 만나다</h3>
            <p>책 띠지에 있는 QR을 휴대폰으로 스캔해 보세요.<br />같은 책을 읽은 사람들이 남긴 한 줄과 음악을 만날 수 있어요.</p>
          </div>

          <div className="visit__close">
            <div className="visit__step">
              <span className="visit__no" aria-hidden="true">03</span>
              <h3>당신만의 여운을 남기다</h3>
              <p>책을 덮은 뒤에도 마음에 남는 것이 있다면,<br />당신의 한 줄과 떠오른 음악을 남겨보세요.</p>
            </div>
            <button className="afterglow__cta-btn" type="button" data-ix="HM-17" onClick={openSpace}>
              <span>공간 둘러보기</span>
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
