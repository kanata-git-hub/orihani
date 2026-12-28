import React from 'react';
import { BOOKING } from '../../constants/data';
import NaverCTA from '../NaverCTA';
import { RecoveryChart } from '../CareGuide';

export default function SolutionAutoSection() {
  return (
    <section id="clinic-auto">
      <h2>교통사고 치료</h2>
      <h3>사고 후 아프세요?</h3>
      <p>사고 후 목과 허리 통증은 물론 어지럼, 메스꺼움, 수면 불편까지 살펴 증상에 맞게 침·약침·추나·한약으로 치료합니다.</p>
      <details>
        <summary>사고 후 통증 변화 예시 보기</summary>
        <RecoveryChart type="accident" />
      </details>
      <NaverCTA text="교통사고 치료 예약" href={BOOKING.accident} placement="care_accident" className="care-button" />
    </section>
  );
}
