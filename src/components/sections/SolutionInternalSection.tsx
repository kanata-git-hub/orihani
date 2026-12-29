import React from 'react';
import GuideLink from '../GuideLink';
import DeokIDyspepsia from '../../assets/deok-i-dyspepsia.webp';
import DeokIFatigue from '../../assets/deok-i-fatigue.webp';
import { BOOKING } from '../../constants/data';
import NaverCTA from '../NaverCTA';

const guides = [
  {
    id: 'digestion', title: '만성 소화불량', name: '오리속편탕',
    question: '또 체할까 걱정되시나요?',
    copy: '잦은 체기와 속쓰림, 식후 답답함을 한약으로 치료합니다.',
    image: DeokIDyspepsia, alt: '식사 앞에서 속이 불편한 덕이',
  },
  {
    id: 'fatigue', title: '만성 피로', name: '오리원기탕',
    question: <>퇴근하면 <span>소파부터 찾으세요?</span></>,
    copy: '수면과 소화 상태에 맞춰 기력을 보충하는 한약을 처방합니다.',
    image: DeokIFatigue, alt: '잠에서 깨어도 피곤한 덕이',
  },
] as const;

const herbalPrices = [
  { days: 30, first: 30, regular: 45 },
  { days: 15, first: 15, regular: 25 },
];

function HerbalOffer() {
  return (
    <div className="care-offer">
      <h3>하루 <strong>1만 원</strong></h3>
      <dl className="herbal-prices">
        {herbalPrices.map(({ days, first, regular }) => (
          <div key={days}>
            <dt>첫 {days}일분</dt>
            <dd>
              <s><span className="sr-only">정상가 </span>{regular}만 원</s>
              <span className="price-arrow" aria-hidden="true">→</span>
              <strong><span className="sr-only">첫 처방가 </span>{first}만 원</strong>
            </dd>
          </div>
        ))}
      </dl>
      <p className="herbal-terms">첫 15일분과 첫 30일분에<br />각각 한 번씩 적용됩니다.</p>
      <p className="care-note"><span>일반 한약 기준 · 녹용 별도</span>{' '}<span>진료 후 처방 · 효과는 개인마다 다릅니다.</span></p>
    </div>
  );
}

export default function SolutionInternalSection() {
  return (
    <section id="clinic-internal" className="care-shell" aria-label="소화불량과 피로 한약 진료">
      {guides.map(({ id, title, name, image, alt, question, copy }) => (
        <article key={id} id={`clinic-${id}`} className="care-article">
          <div className="care-intro">
            <header>
              <h2>{title}<strong>{name}</strong></h2>
              <h3>{question}</h3>
            </header>
            <img src={image} alt={alt} width="1200" height="800" loading="lazy" decoding="async" />
            <p>{copy}</p>
            <GuideLink id={id} />
          </div>
          <div>
            <HerbalOffer />
            <div className="care-actions">
              <NaverCTA href={BOOKING[id]} text={title + ' 예약'} placement={`care_${id}`} className="care-button" showIcon={false} />
              <a href="tel:0537537797" className="care-phone" onClick={() =>
                (window as any).gtag?.('event', 'click_phone', { cta_placement: `care_${id}` })
              }>전화 문의</a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
