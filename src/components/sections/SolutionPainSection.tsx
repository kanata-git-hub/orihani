import React from 'react';
import { BOOKING } from '../../constants/data';
import NaverCTA from '../NaverCTA';
import PainPointSection from './PainPointSection';
import { RecoveryChart } from '../CareGuide';

export default function SolutionPainSection() {
  return (
    <div className="care-shell">
      <section id="clinic-pain" className="care-article">
        <PainPointSection />
        <div>
          <div className="pain-treatment">
            <h3>도침 치료</h3>
            <p>끝이 납작한 특수침으로 통증 부위의 굳은 조직을 풀어 줍니다.</p>
            <h3>추나 치료</h3>
            <p>한의사가 손으로 근육과 관절을 밀고 당기며 움직임이 불편한 부위를 치료합니다.</p>
            <details>
              <summary>통증 변화 예시 보기</summary>
              <RecoveryChart type="pain" />
            </details>
          </div>
          <div className="care-actions">
            <NaverCTA text="만성통증 치료 예약" href={BOOKING.pain} placement="care_pain" className="care-button" showIcon={false} />
            <a href="tel:0537537797" className="care-phone">전화 문의</a>
          </div>
        </div>
      </section>
    </div>
  );
}
