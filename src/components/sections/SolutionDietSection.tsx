import React from 'react';
import { BOOKING } from '../../constants/data';
import NaverCTA from '../NaverCTA';

export default function SolutionDietSection() {
  return (
    <section id="clinic-diet">
      <h2>다이어트 한약</h2>
      <p>생활에 맞는 식사 방법을 함께 정하고, 식욕과 붓기, 피로에 따라 한약 처방을 조절합니다.</p>
      <NaverCTA text="다이어트 한약 예약" href={BOOKING.diet} placement="care_diet" className="care-button" />
    </section>
  );
}
