import React from 'react';
import { ChevronRight } from 'lucide-react';
import { NAVER_REVIEWS_URL } from '../../constants/data';

export default function ReviewSection() {
  return (
    <div className="text-center pb-12 md:pb-16">
      <a
        href={NAVER_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 text-xl font-bold text-primary min-h-12 underline underline-offset-8 decoration-primary/40 hover:decoration-primary"
      >
        네이버 방문자 리뷰 보기
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </a>
    </div>
  );
}
