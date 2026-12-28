import React from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { CLINIC_HOURS, NAVER_REVIEWS_URL } from '../../constants/data';

export default function HeroSection({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="care-shell">
        <div className="hero-main">
          <h1 id="hero-title">더 나은 치료를<br /><span>늘 고민합니다</span></h1>
          <a
            className="hero-reviews"
            href={NAVER_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="네이버 후기 보기 (새 창)"
          >
            네이버 후기 <ArrowUpRight aria-hidden="true" />
          </a>
          <button className="hero-profile" type="button" onClick={() => onSelect('profile')}>
            <img src="/og-image.jpg" alt="오리한의원 손영남 대표원장" width="1200" height="630" fetchPriority="high" />
            <span>원장 소개 <ChevronRight aria-hidden="true" /></span>
          </button>
        </div>
        <dl className="hero-hours" aria-label="진료 시간">
          <div><dt>평일</dt><dd>{CLINIC_HOURS.weekday}</dd></div>
          <div><dt>토요일</dt><dd>{CLINIC_HOURS.saturday}</dd></div>
          <div className="weekday-break">
            <dt><span className="sr-only">평일 </span>휴게시간</dt>
            <dd>{CLINIC_HOURS.weekdayBreak}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
