import React from 'react';
import GuideLink from '../GuideLink';
import { BOOKING } from '../../constants/data';
import NaverCTA from '../NaverCTA';

export default function SolutionDietSection() {
  return (
    <section id="clinic-diet">
      <h2>다이어트 한약</h2>
      <p>
        식욕 조절 강도에 따라<br />
        4단계로 나누고, 수면 상태와<br />
        다른 증상에 맞춰 처방합니다.
      </p>
      <GuideLink id="diet" />
      <NaverCTA text="다이어트 한약 예약" href={BOOKING.diet} placement="care_diet" className="care-button" />
    </section>
  );
}
