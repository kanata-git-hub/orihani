export const CLINIC_HOURS = {
  weekday: '10:00 ~ 19:30',
  weekdayBreak: '14:00 ~ 15:00',
  saturday: '10:00 ~ 14:00',
};

export const WEEKDAY_LUNCH = {
  hours: '11:30 ~ 14:00',
  lastCheckIn: '13:30',
};

export const NAV_LINKS = [
  { id: 'clinic-digestion', label: '소화불량' },
  { id: 'clinic-fatigue', label: '피로' },
  { id: 'clinic-pain', label: '만성통증' },
  { id: 'clinic-auto', label: '교통사고' },
  { id: 'clinic-diet', label: '다이어트' }
];

export const NAVER_REVIEWS_URL = 'https://m.place.naver.com/hospital/2068032626/review/visitor';
const item = 'https://m.booking.naver.com/booking/16/bizes/1778377/items/';
export const BOOKING = {
  digestion: item + '8217161',
  fatigue: item + '8217294',
  pain: item + '8242320',
  accident: item + '8242107',
  diet: item + '8217472',
  gongjindan: item + '8217309',
};
