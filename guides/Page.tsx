import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ArrowUpRight, ChevronLeft, ChevronRight, ChevronDown, Phone } from 'lucide-react';
import { BOOKING } from '../src/constants/data';
import type { Guide } from './content';

export const origin = 'https://orihani.com';
export const guideUrl = (id: string) => `/clinic/${id}/`;

// A compact version of the example the doctor shows in the consultation room.
function AccidentExample() {
  return <>
    <figure>
      <div className="legend" aria-hidden="true"><span>치료했을 때</span><span>치료하지 않았을 때</span></div>
      <svg viewBox="0 0 324 124" role="img" aria-label="사고 직후부터 약 한 달까지 통증이 오르내리는 진료실 설명 예시. 녹색 실선은 치료한 경우, 주황색 점선은 치료하지 않은 경우입니다.">
        <path d="M17 28V96H309" stroke="#bcad9b" fill="none" />
        <g fill="none" strokeLinecap="round" strokeWidth="3.5">
          <path d="M17 31 Q46 51 63 40 T110 44 T157 49 T204 51 T251 54 T305 56" stroke="#af4c2e" strokeDasharray="5 6" />
          <path d="M17 31 C52 76 54 30 83 52 S110 77 132 65 S170 95 196 80 S230 86 254 89 L305 95" stroke="#146951" />
        </g>
        <g fill="#146951"><circle cx="17" cy="31" r="4" /><circle cx="305" cy="95" r="4" /></g>
        <g fontSize="15" fontWeight="700" fill="#61564b">
          <text x="2" y="17">통증</text><text x="5" y="118">사고 직후</text>
          <text x="316" y="118" textAnchor="end">약 한 달</text>
        </g>
      </svg>
      <figcaption>회복 기간과 치료 반응은 개인마다 다릅니다.</figcaption>
    </figure>
    <section className="together">
      <h2>어지럼 · 구역감 · 두근거림 · 불면</h2>
      <p>저희가 진료해 보면, 교통사고로 오시는 분 중 <strong>약 절반</strong>은 이 중 한 가지 이상을 겪고 계십니다.</p>
      <p>증상에 맞춰 한약을 처방합니다.<strong className="course">7일분씩 세 차례, 총 21일분</strong></p>
    </section>
    <h2 className="treatment">통증 치료의 목표</h2>
  </>;
}

function PageBody({ guide }: { guide: Guide }) {
  const { id, title, intro, name, points, notice, sections, sources, booking } = guide;
  return <main>
    <article>
      <p className="topic">{name}</p>
      <h1>{title}</h1>
      <p className="lead">{intro}</p>
      {id === 'auto' && <AccidentExample />}
      {id === 'pain' && <h2 className="treatment">치료 후 호전 정도를 확인하는 방법</h2>}
      {id === 'ultrasound' && <p className="lead">아래와 같은 통증이 일반 약침이나 도침, 추나로 잘 낫지 않을 때 사용합니다.</p>}
      {points.length > 0 && <dl className="points">
        {points.map(([what, how]) => <div key={what}><dt>{what}</dt><dd>{how}</dd></div>)}
      </dl>}
      {id === 'pain' && <nav className="treatments" aria-label="통증 치료별 자세한 안내">
        <a href={guideUrl('acupotomy')}>도침 치료 <ChevronRight aria-hidden="true" /></a>
        <a href={guideUrl('ultrasound')}>초음파 유도 약침 <ChevronRight aria-hidden="true" /></a>
      </nav>}
      {notice && <aside><strong>시술 후 주의사항</strong> {notice}</aside>}
      {sections.length > 0 && <section className="questions" aria-label="진료 설명">
        {sections.map(([heading, text]) => <details key={heading}>
          <summary>{heading}<ChevronDown aria-hidden="true" /></summary>
          <p>{text}</p>
        </details>)}
      </section>}
    </article>
    <div className="contact">
      <a href={BOOKING[booking]} target="_blank" rel="noopener noreferrer" data-event="click_naver_reservation">
        네이버 예약 <ArrowUpRight aria-hidden="true" />
      </a>
      <a href="tel:0537537797" data-event="click_phone"><Phone aria-hidden="true" /> 전화 문의</a>
    </div>
    {sources.length > 0 && <details className="sources">
      <summary>의학 참고 자료<ChevronDown aria-hidden="true" /></summary>
      {sources.map(([title, url]) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">
        {title} <ArrowUpRight aria-hidden="true" />
      </a>)}
    </details>}
  </main>;
}

export function renderGuide(guide: Guide, logo: string) {
  const { id, name, intro, booking } = guide;
  const subpage = booking === 'pain' && id !== 'pain';
  const title = `${name} | 대구 동구 오리한의원`;
  const url = origin + guideUrl(id);
  return '<!doctype html>' + renderToStaticMarkup(
    <html lang="ko">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={intro} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="오리한의원" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={intro} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={origin + '/og-image.jpg'} />
        <link rel="icon" type="image/png" href={logo} />
        <link rel="stylesheet" href="/clinic/guide.css" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400..900&display=swap" />
      </head>
      <body className={booking}>
        <header>
          <div>
            <a href="/" className="brand"><img src={logo} alt="" width="34" height="34" />오리한의원</a>
            <a href={subpage ? guideUrl('pain') : '/#clinic-' + id}>
              <ChevronLeft aria-hidden="true" />{subpage ? '만성통증' : '진료 안내'}
            </a>
          </div>
        </header>
        <PageBody guide={guide} />
        <footer>
          <p>오리한의원</p>
          <a href="https://naver.me/FzsJSH0h" target="_blank" rel="noopener noreferrer">대구 동구 동대구로 445, 2층 <ArrowUpRight aria-hidden="true" /></a>
          <a href="tel:0537537797">053-753-7797</a>
        </footer>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-8VJ9B7FK5K" />
        <script>{`window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','G-8VJ9B7FK5K');
document.querySelectorAll('[data-event]').forEach(function(link){
  link.addEventListener('click',function(){gtag('event',link.dataset.event,{cta_placement:'guide_${id}'});});
});`}</script>
      </body>
    </html>
  );
}
