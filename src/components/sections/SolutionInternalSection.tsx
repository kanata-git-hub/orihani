import React, { useRef } from 'react';
import { useInView } from 'motion/react';
import DeokIDyspepsia from '../../assets/deok-i-dyspepsia.webp';
import DeokIFatigue from '../../assets/deok-i-fatigue.webp';
import NaverCTA from '../NaverCTA';

const careBookings = {
  digestion: { text: '만성 소화불량 예약', href: 'https://m.booking.naver.com/booking/16/bizes/1778377/items/8217161' },
  fatigue: { text: '만성 피로 예약', href: 'https://m.booking.naver.com/booking/16/bizes/1778377/items/8217294' }
};

const herbalPrices = [
  { days: 15, first: 15, regular: 25 },
  { days: 30, first: 30, regular: 45 },
];

function HerbalOffer({ care }: { care: keyof typeof careBookings }) {
  const placement = `care_${care}`;
  function trackCall() {
    if (typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'click_phone', { cta_placement: placement });
    }
  }

  return (
    <div className="care-offer">
      <h3>일반 한약 비용 안내</h3>
      <dl className="herbal-prices">
        {herbalPrices.map(({ days, first, regular }) => (
          <div key={days}>
            <dt>첫 {days}일</dt>
            <dd><strong>{first}만 원</strong></dd>
            <dd>정상가 {regular}만 원</dd>
          </div>
        ))}
      </dl>
      <p className="herbal-terms">첫 15일 · 첫 30일 각각 1인 1회<br />
        15일을 먼저 처방받아도 <span>첫 30일은 30만 원입니다.</span></p>
      <p className="care-note">일반 한약 기준 · 녹용 처방 별도<br />
        처방은 진료 후 결정하며, 치료 효과와 회복 기간에는 개인차가 있습니다.</p>
      <div className="care-actions">
        <NaverCTA {...careBookings[care]} placement={placement} className="care-button" />
        <a href="tel:0537537797" className="care-phone" onClick={trackCall}>전화로 문의</a>
      </div>
    </div>
  );
}

export default function SolutionInternalSection() {
  const guide = useRef<HTMLElement>(null);
  const inView = useInView(guide, { margin: '-110px 0px 0px 0px' });

  return (
    <section ref={guide} id="clinic-internal" className="care-section care-internal" data-in-view={inView}>
      <div className="care-shell">
        <article id="clinic-digestion" className="care-article">
          <div className="care-intro">
            <img src={DeokIDyspepsia} alt="식사 앞에서 속이 불편한 덕이" width="1536" height="1024" loading="lazy" decoding="async" />
            <header className="care-heading">
              <h2>만성 소화불량<br /><strong>오리속편탕</strong></h2>
            </header>
          </div>
          <h3>어떤 증상이 있으신가요?</h3>
          <div className="care-two-cards">
            <div className="care-card care-peach">
              <h4>속이 쓰리고<br />화끈거려요</h4>
              <p>밤에도 속이 쓰려<br />잠들기 어려워요</p>
            </div>
            <div className="care-card care-mint">
              <h4>잘 체하고<br />막힌 듯 답답해요</h4>
              <p>소화제를 먹어도<br />자꾸 체해요</p>
            </div>
          </div>
          <div className="care-highlight herbal-goal">
            <strong><span>식사 후에도, 잠들 때도</span> <span>속이 편하도록</span></strong>
            <p><b>오리속편탕</b>으로 속쓰림과 잦은 체기, 꽉 막힌 듯한 답답함을 함께 다스립니다.</p>
          </div>
          <HerbalOffer care="digestion" />
        </article>

        <article id="clinic-fatigue" className="care-article">
          <div className="care-intro">
            <img src={DeokIFatigue} alt="잠에서 깨어도 피곤한 덕이" width="1200" height="800" loading="lazy" decoding="async" />
            <header className="care-heading">
              <h2>만성 피로<br /><strong>오리원기탕</strong></h2>
            </header>
          </div>
          <h3>쉬어도 피곤하다면 <span>잠과 기력을 함께 살펴요</span></h3>
          <div className="care-two-cards">
            <div className="care-card care-peach">
              <h4>잠들기 어려워요</h4>
              <p>밤에도 긴장이<br />풀리지 않아요</p>
            </div>
            <div className="care-card care-blue">
              <h4>자다가 자주 깨요</h4>
              <p>아침부터 몸이 무겁고<br />기운이 없어요</p>
            </div>
          </div>
          <div className="care-highlight herbal-goal">
            <strong><span>밤에는 편히 쉬고</span> <span>아침엔 가볍게 일어나도록</span></strong>
            <p><b>오리원기탕</b>으로 스트레스와 긴장을 덜고 부족한 기력을 보충합니다.</p>
          </div>
          <HerbalOffer care="fatigue" />
        </article>
      </div>
    </section>
  );
}
