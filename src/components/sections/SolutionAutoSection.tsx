import React from 'react';
import { BOOKING } from '../../constants/data';
import NaverCTA from '../NaverCTA';
import { RecoveryChart } from '../CareGuide';

export default function SolutionAutoSection() {
  return (
    <section id="clinic-auto">
      <h2>교통사고 치료</h2>
      <h3>사고 후 아프세요?</h3>
      <p>목이나 허리 통증과 함께 어지럼, 메스꺼움, 수면 불편도 살핍니다. 진찰 후 침, 약침, 추나, 한약 등 필요한 치료를 안내합니다.</p>
      <details>
        <summary>사고 후 통증 변화 예시 보기</summary>
        <RecoveryChart type="accident" />
      </details>
      <NaverCTA text="교통사고 진료 예약" href={BOOKING.accident} placement="care_accident" className="care-button" />
    </section>
  );
}
