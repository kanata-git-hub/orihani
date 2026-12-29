import React from 'react';
import GuideLink from '../GuideLink';
import { BOOKING } from '../../constants/data';
import NaverCTA from '../NaverCTA';

export default function SolutionDietSection() {
  return (
    <section id="clinic-diet">
      <h2>다이어트 한약</h2>
      <p>
        한약을 4단계로 구분하여<br />
        식욕을 알맞게 조절하고<br />
        다른 증상도 함께 치료합니다.
      </p>
      <GuideLink id="diet" />
      <NaverCTA text="다이어트 한약 예약" href={BOOKING.diet} placement="care_diet" className="care-button" />
    </section>
  );
}
