import React from 'react';
import CharacterImage from '../../1대1 오원장.png';

export default function PainPointSection() {
  return (
    <div className="care-intro">
      <header>
        <h2>만성통증<strong>도침·추나</strong></h2>
        <h3>목, 어깨, 허리 통증이 <span>자꾸 반복되나요?</span></h3>
      </header>
      <img src={CharacterImage} alt="오원장 캐릭터" width="400" height="400" loading="lazy" decoding="async" />
      <p>어디가 아픈지, 어떤 움직임이 불편한지, 통증이 언제부터 어떻게 반복되는지 살핍니다.</p>
    </div>
  );
}
