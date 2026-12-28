import React from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import BookingCTA from '../BookingCTA';
import PrimaryCareSection from './PrimaryCareSection';
import { NAVER_REVIEWS_URL, WEEKDAY_LUNCH } from '../../constants/data';
import DoctorImage from '../../프사 1대1.png';

export default function HeroSection({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="care-shell hero-grid">
        <div className="hero-copy">
          <p className="hero-label">
            <span className="care-digestion">소화불량</span><span className="divider">·</span>
            <span className="care-fatigue">피로</span><span className="divider">·</span>
            <span className="care-pain">만성통증</span> 치료
          </p>
          <h1 id="hero-title">치료받아도<br /><span>그때뿐인가요?</span></h1>
          <PrimaryCareSection onSelect={onSelect} />
          <div className="hero-actions">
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
          <div className="lunch">
            <p>평일 점심 진료</p>
            <strong>{WEEKDAY_LUNCH.hours}</strong>
            <p>접수 마감 <b>{WEEKDAY_LUNCH.lastCheckIn}</b></p>
          </div>
        </div>
      </div>
    </section>
  );
}
