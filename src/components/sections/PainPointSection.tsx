import React from 'react';
import GuideLink from '../GuideLink';
import CharacterImage from '../../1대1 오원장.png';

export default function PainPointSection() {
  return (
    <div className="care-intro">
      <header>
        <h2>만성통증<strong>도침·추나</strong></h2>
        <h3>목, 어깨, 허리 통증이 <span>자꾸 반복되나요?</span></h3>
      </header>
      {/* Clip the off-white paper to the original character's 1024px outline. */}
      <svg className="doctor-duck" viewBox="130 0 764 1024" role="img" aria-label="오원장 캐릭터">
        <defs>
          <clipPath id="doctor-duck-outline">
            <path d="M344 565
              C269 530 231 477 231 382
              C231 247 314 157 432 121
              C454 114 484 62 522 62
              C543 62 545 84 538 106
              C578 79 640 73 618 125
              Q616 129 622 131
              C730 171 793 262 793 381
              C793 475 751 531 679 565
              C746 607 777 671 776 739
              Q776 779 758 813
              L781 1024 H252 L269 848
              C241 830 229 800 229 760
              C229 673 281 603 344 565 Z" />
          </clipPath>
        </defs>
        <image href={CharacterImage} width="1024" height="1024" clipPath="url(#doctor-duck-outline)" />
      </svg>
      <p>어떤 동작에서 통증이 생기는지 살펴 침·도침·약침·추나로 치료합니다.</p>
      <GuideLink id="pain" />
    </div>
  );
}
