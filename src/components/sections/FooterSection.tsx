import React from 'react';
import { Clock, MapPin, Car, Instagram, Youtube, Globe } from 'lucide-react';
import BookingCTA from '../BookingCTA';
import { WEEKDAY_LUNCH } from '../../constants/data';
import KakaoMap from '../KakaoMap';
import DoctorImage from '../../프사 1대1.png';

export default function FooterSection() {
  return (
    <footer className="bg-primary text-[#fff8ea] pt-12 md:pt-20 pb-10 md:pb-12">
      <div className="max-w-5xl mx-auto px-3 min-[360px]:px-4 md:px-6">
        <div id="profile" className="flex flex-col items-center text-center mb-10 md:mb-16">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-4 md:mb-6 bg-[#fefaf4]">
            <img src={DoctorImage} alt="손영남 대표원장" className="w-full h-full object-cover" 
                 onError={(e) => { e.currentTarget.style.display='none'; }} />
          </div>
          <h2 className="doctor-motto">
            “이분이 나으시려면<br />내가 뭘 더 할 수 있을까?”
          </h2>
          <p className="doctor-message">
            <span>약침, 도침, 추나,</span>{' '}<span>초음파 유도 약침, 한약까지.</span><br />
            <span>제가 배운 모든 치료법 중에서</span>{' '}
            <span>환자분께 맞는 방법을 찾아</span>{' '}
            <span>끝까지 치료하겠습니다.</span>
          </p>
          <p className="text-xl md:text-2xl text-accent font-bold">대표원장 손영남</p>

          <div className="doctor-history w-full max-w-2xl text-left">
            <h3 className="text-xl md:text-2xl font-bold mb-4 text-accent">약력</h3>
            <ul className="text-white space-y-2 break-keep">
              <li>동국대학교 한의과대학 졸업</li>
              <li>척추신경추나의학회 정회원</li>
              <li>한방비만학회 정회원</li>
              <li>한방비만치료 인증한의사 (전문가과정 수료)</li>
              <li>&lt;실전 한약가이드&gt; 번역 출간</li>
              <li>신세계한의원 진료원장 (2017)</li>
              <li>인제요양병원 한방과장 (2018~2020)</li>
              <li>홍제한의원 진료원장 (2021~2025)</li>
            </ul>
          </div>
        </div>

        <div id="info" className="grid md:grid-cols-2 gap-12 md:gap-16 border-t border-white/20 pt-9 md:pt-12 mb-10 md:mb-14">
          <div>
            <h3 className="text-white text-2xl md:text-3xl font-bold mb-6 md:mb-8 flex items-center gap-3">
              <MapPin className="w-6 h-6 md:w-8 md:h-8 text-accent" /> 오시는 길
            </h3>
            <p className="text-xl md:text-2xl text-white mb-2 md:mb-3">대구 동구 동대구로 445, 2층</p>
            <p className="text-lg md:text-xl text-white/90 mb-4 md:mb-6 break-keep">(영남일보 동대구역 방면 옆 건물)</p>
            <KakaoMap />
            <a 
              href="https://naver.me/FzsJSH0h"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center font-bold transition-colors rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 md:px-6 py-2.5 md:py-3 mb-6 md:mb-8 text-lg"
            >
              <MapPin className="w-4 h-4 md:w-5 md:h-5 mr-2" />
              네이버 지도로 보기
            </a>
            <div className="flex items-start gap-3 md:gap-4">
              <Car className="w-6 h-6 md:w-8 md:h-8 text-accent shrink-0" />
              <p className="text-lg leading-relaxed text-white break-keep">건물 뒤편 <strong>전용 주차장</strong> 무료 이용</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-white text-2xl md:text-3xl font-bold mb-6 md:mb-8 flex items-center gap-3">
              <Clock className="w-6 h-6 md:w-8 md:h-8 text-accent" /> 진료 시간
            </h3>
            <ul className="space-y-3 md:space-y-4 text-lg md:text-xl">
              <li className="flex justify-between border-b border-white/10 pb-3 md:pb-4 items-center">
                <span className="text-white">평일</span>
                <span className="text-white font-bold text-right ml-4">10:00 - 19:30</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-3 md:pb-4 items-center">
                <span className="text-accent font-bold whitespace-nowrap">평일 점심 진료</span>
                <span className="text-right ml-2 tabular-nums">
                  <span className="block text-accent font-bold whitespace-nowrap">{WEEKDAY_LUNCH.hours}</span>
                  <span className="block text-white text-[17px] md:text-lg whitespace-nowrap">
                    접수 마감 <strong>{WEEKDAY_LUNCH.lastCheckIn}</strong>
                  </span>
                </span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-3 md:pb-4 items-center">
                <span className="text-white whitespace-nowrap">휴게시간</span>
                <span className="text-white/90 text-right ml-4">14:00 - 15:00</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-3 md:pb-4 items-center">
                <span className="text-accent font-bold whitespace-nowrap">토요일</span>
                <span className="text-accent font-bold text-right ml-4">10:00 - 14:00</span>
              </li>
              <li className="flex justify-between pt-3 md:pt-4 items-center">
                <span className="text-red-300">일요일 / 공휴일</span>
                <span className="text-red-300 font-bold text-right ml-4">휴진</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-contact">
          <a href="tel:0537537797">전화 문의 <strong>053-753-7797</strong></a>
          <BookingCTA text="네이버 예약하기" showIcon={false} />
        </div>

        <div className="flex flex-col items-center mt-7 md:mt-10">
          <div className="flex items-center gap-4 mb-8">
            <a href="https://blog.naver.com/orihani" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-accent hover:text-primary transition-colors rounded-full text-white">
              <Globe className="w-6 h-6" />
              <span className="sr-only">네이버 블로그</span>
            </a>
            <a href="https://www.youtube.com/@Dr.O_Sitcom" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-accent hover:text-primary transition-colors rounded-full text-white">
              <Youtube className="w-6 h-6" />
              <span className="sr-only">유튜브 채널</span>
            </a>
            <a href="https://www.instagram.com/ori.han.i/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-accent hover:text-primary transition-colors rounded-full text-white">
              <Instagram className="w-6 h-6" />
              <span className="sr-only">인스타그램</span>
            </a>
          </div>

          <div className="text-center text-white/90 text-[17px] md:text-lg">
            <p>© {new Date().getFullYear()} 오리한의원</p>
            <p className="mt-3 md:mt-4 break-keep text-balance">본 페이지의 모든 내용은 의료법을 준수하여 작성되었습니다.<br className="hidden md:block"/>환자 개인의 체질과 상태에 따라 치료 결과가 다를 수 있으며, 시술 전 원장님과의 1:1 상담이 필수입니다.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
