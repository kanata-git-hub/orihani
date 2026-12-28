import React from 'react';
import { BOOKING } from '../../constants/data';
import NaverCTA from '../NaverCTA';

export default function SolutionDietSection() {
  return (
    <section id="clinic-diet">
      <h2>다이어트 한약</h2>
      <p>
        <span className="max-[359px]:tracking-[-0.055em]">식욕을 4단계로 구분한 한약으로</span><br />
        알맞게 조절하고<br />
        다른 증상도 치료합니다.
      </p>
      <NaverCTA text="다이어트 한약 예약" href={BOOKING.diet} placement="care_diet" className="care-button" />
    </section>
  );
}
