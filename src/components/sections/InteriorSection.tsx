import React from 'react';
import BedImage from '../../assets/treatment-bed.webp';
import TreatmentRoomImage from '../../치료실 전경.jpg';

export default function InteriorSection() {
  return (
    <section className="care-shell pt-12 pb-8 md:pt-16 md:pb-10" aria-labelledby="treatment-room-title">
      <h2 id="treatment-room-title" className="text-3xl md:text-4xl font-bold">1인 치료실</h2>
      <p className="mt-3 text-balance md:text-xl">
        주변 시선을 의식하지 않고 편안하게 치료받으실 수 있습니다.
      </p>
      <div className="mt-5 grid gap-3 md:mt-6 md:grid-cols-2 md:gap-5">
        <img src={BedImage} alt="1인 치료실 안의 치료 베드와 치료 기기"
          width="2048" height="946" loading="lazy" decoding="async" className="h-auto w-full rounded-lg" />
        <img src={TreatmentRoomImage} alt="치료실 전경과 각 공간을 구분하는 커튼"
          width="4000" height="1848" loading="lazy" decoding="async" className="h-auto w-full rounded-lg" />
      </div>
    </section>
  );
}
