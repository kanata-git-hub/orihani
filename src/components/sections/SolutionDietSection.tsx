import React from 'react';
import { BOOKING } from '../../constants/data';
import NaverCTA from '../NaverCTA';

export default function SolutionDietSection() {
  return (
    <section id="clinic-diet">
      <h2>다이어트 한약</h2>
      <h3>살 빼기 힘드세요?</h3>
      <p>평소 식사 습관과 식욕, 붓기, 피로를 살핍니다. 생활에 맞는 식사 방법을 함께 정하고, 몸 상태에 따라 한약 처방을 단계별로 조절합니다.</p>
      <NaverCTA text="다이어트 한약 예약" href={BOOKING.diet} placement="care_diet" className="care-button" />
    </section>
  );
}
