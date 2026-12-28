import React from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import BookingCTA from '../BookingCTA';
import { CLINIC_HOURS, NAVER_REVIEWS_URL } from '../../constants/data';
import DoctorImage from '../../프사 1대1.png';

export default function HeroSection({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="care-shell hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">치료받아도<br /><span>그때뿐인가요?</span></h1>
          <div id="hero-actions" className="hero-actions">
            <BookingCTA className="hero-booking" text="네이버 예약" />
            <a
              className="hero-reviews"
              href={NAVER_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="네이버 후기 보기 (새 창)"
            >
              네이버 후기 <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-side">
          <button className="hero-profile" type="button" onClick={() => onSelect('profile')}>
            <img src={DoctorImage} alt="오리한의원 손영남 대표원장" width="400" height="400" fetchPriority="high" />
            <span>원장 소개 <ChevronRight size={16} aria-hidden="true" /></span>
          </button>
          <dl className="hero-hours" aria-label="진료 시간">
            <div><dt>평일</dt><dd>{CLINIC_HOURS.weekday}</dd></div>
            <div className="weekday-break">
              <dt><span className="sr-only">평일 </span>휴게시간</dt>
              <dd>{CLINIC_HOURS.weekdayBreak}</dd>
            </div>
            <div><dt>토요일</dt><dd>{CLINIC_HOURS.saturday}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
