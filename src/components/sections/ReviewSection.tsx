import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function ReviewSection() {
  return (
    <div className="text-center pb-12 md:pb-16">
      <a
        href="https://m.place.naver.com/hospital/2068032626/review/visitor"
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
