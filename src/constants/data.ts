export const WEEKDAY_LUNCH = {
  hours: '11:30 ~ 14:00',
  lastCheckIn: '13:30',
};

export const REVIEW_KEYWORDS = [
  "친절하고 꼼꼼해요", 
  "치료 효과가 좋아요", 
  "과잉진료가 없어요", 
  "시설이 깔끔해요", 
  "설명을 잘 해주세요", 
  "주차가 편해요",
  "약침 안 아프게 놔주세요", 
  "다이어트 효과 봤어요"
];

export const NAV_LINKS = [
  { id: 'clinic-digestion', label: '소화불량' },
  { id: 'clinic-fatigue', label: '피로' },
  { id: 'clinic-pain', label: '만성통증' },
  { id: 'clinic-auto', label: '교통사고' },
  { id: 'clinic-diet', label: '다이어트' }
];

const item = 'https://m.booking.naver.com/booking/16/bizes/1778377/items/';
export const BOOKING = {
  digestion: item + '8217161',
  fatigue: item + '8217294',
  pain: item + '8242320',
  accident: item + '8242107',
  diet: item + '8217472',
  gongjindan: item + '8217309',
};
