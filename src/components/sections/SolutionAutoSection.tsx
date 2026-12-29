import React from 'react';
import GuideLink from '../GuideLink';
import { BOOKING } from '../../constants/data';
import NaverCTA from '../NaverCTA';
import { RecoveryChart } from '../CareGuide';

export default function SolutionAutoSection() {
  return (
    <section id="clinic-auto" className="care-article" aria-labelledby="accident-title">
      <div className="care-intro accident-intro">
        <header>
          <h2 id="accident-title">교통사고 후 <strong>통증·동반 증상 치료</strong></h2>
          <h3>사고 직후엔 괜찮았는데 <span>다음 날 더 아프신가요?</span></h3>
        </header>
        <details>
          <summary>사고 후 통증 변화 예시 보기</summary>
          <RecoveryChart type="accident" />
        </details>
        <GuideLink id="auto" />
      </div>
      <div>
        <div className="pain-treatment">
          <h3>목·어깨·허리 통증</h3>
          <p>고개를 돌리거나 허리를 숙일 때 어디가 아픈지 살펴 <span className="inline-block">침·약침·추나로 치료합니다.</span></p>
          <h3>어지럼·메스꺼움·두근거림·불면</h3>
          <p>증상에 맞춰 한약을 7일분씩 세 차례, <span className="inline-block">총 21일분 처방합니다.</span></p>
        </div>
        <div className="care-actions">
          <NaverCTA text="교통사고 치료 예약" href={BOOKING.accident} placement="care_accident" className="care-button" showIcon={false} />
          <a href="tel:0537537797" className="care-phone">전화 문의</a>
        </div>
      </div>
    </section>
  );
}
