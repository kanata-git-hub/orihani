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
            <h3>이렇게 진료합니다</h3>
            <p>진찰 결과에 따라 침, 도침, 약침, 추나 중 어떤 치료가 적합한지 설명드립니다.</p>
            <p><b>도침</b>은 끝이 납작한 특수침으로 굳은 조직을 풀어 주는 치료입니다.</p>
            <details>
              <summary>통증 변화 예시 보기</summary>
              <RecoveryChart type="pain" />
            </details>
          </div>
          <div className="care-actions">
            <NaverCTA text="만성통증 예약" href={BOOKING.pain} placement="care_pain" className="care-button" />
            <a href="tel:0537537797" className="care-phone">전화 문의</a>
          </div>
        </div>
      </section>
    </div>
  );
}
