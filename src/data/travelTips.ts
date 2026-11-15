import { RELATED_SITES } from './sites';

// 출발 전 준비 가이드(public/guide/*). 2026-11-15 travelcoupon.tipspedia.kr 글을 합쳤다. 글을 추가·수정하면 이 목록도 같이 고친다.
export type TravelTipTopic = '환전·카드' | '공항·라운지' | '로밍·유심' | '여행 준비';

export interface TravelTip {
  slug: string;
  topic: TravelTipTopic;
  title: string;
  summary: string;
}

export const TRAVEL_TIPS: TravelTip[] = [
  {
    slug: 'hana-travelog-card-guide',
    topic: '환전·카드',
    title: '하나카드 트래블로그, 발급부터 환전·해외 ATM 수수료까지 정리',
    summary: '외화 충전 방식과 수수료, 해외에서 결제할 때 원화결제를 피하는 법을 정리했습니다.',
  },
  {
    slug: 'europe-travel-card-guide',
    topic: '환전·카드',
    title: '유럽 트래블카드 추천, 유로·파운드·스위스프랑 지원과 ATM 조건 비교',
    summary: '유럽 통화 지원 여부와 ATM 인출 조건으로 트래블카드를 고르는 기준을 담았습니다.',
  },
  {
    slug: 'shinhan-exchange-rate-discount',
    topic: '환전·카드',
    title: '신한은행 환전우대, 쏠 앱 우대율과 인천공항에서 못 받는 이유',
    summary: '쏠 앱 통화별 환율우대율과, 2023년 말부터 인천공항에서 신한 환전을 받을 수 없는 점을 정리했습니다.',
  },
  {
    slug: 'incheon-airport-lounge-free-card',
    topic: '공항·라운지',
    title: '인천공항 라운지 무료 입장 카드, 신용·체크카드와 이용권 가격 정리',
    summary: '신용·체크카드별 입장 방식과 전월 실적 조건, 마티나·스카이허브 현장 이용료와 이용권 가격을 정리했습니다.',
  },
  {
    slug: 'airport-lounge-debit-card',
    topic: '공항·라운지',
    title: '공항라운지 체크카드, 신용카드 없이 인천공항 라운지 쓰는 방법',
    summary: '체크카드 라운지 혜택의 조건과 이용권 단품 구매까지 비교했습니다.',
  },
  {
    slug: 'overseas-roaming-how-to',
    topic: '로밍·유심',
    title: '해외로밍 방법, 출국 전 설정과 요금 폭탄 막는 순서 (SKT·KT·LG U+)',
    summary: '자동로밍과 로밍 요금제 차이, 데이터 로밍 켜고 끄는 메뉴와 해외 전화 요금을 담았습니다.',
  },
  {
    slug: 'overseas-esim-guide',
    topic: '로밍·유심',
    title: '해외 이심(eSIM) 쓰는 법, 유심칩·로밍과 무엇이 다를까',
    summary: '지원 기종 확인부터 설치 시점, 한국 번호를 같이 쓰는 듀얼심 설정까지 정리했습니다.',
  },
  {
    slug: 'travel-insurance-comparison-site',
    topic: '여행 준비',
    title: '해외여행자보험 비교사이트, 보험다모아로 보험료 싸게 고르는 순서',
    summary: '공식 비교사이트 보험다모아 활용법과 나이별 실제 보험료, 싼 상품을 고르기 전 확인할 보장을 정리했습니다.',
  },
  {
    slug: 'travel-insurance-flight-delay',
    topic: '여행 준비',
    title: '여행자보험 지연보상, 비행기 지연 때 받는 조건과 청구 서류',
    summary: '지연 보상 특약 조건과 청구 서류, 항공사 보상과의 차이를 정리했습니다.',
  },
];

/** 옛 travelcoupon 글 slug -> 이 사이트 가이드 경로 */
const GUIDE_PATH: Record<string, string> = {
  'hana-travelog-card-guide': '/guide/hana-travelog-card-guide/',
  'europe-travel-card-guide': '/guide/europe-travel-card-guide/',
  'shinhan-exchange-rate-discount': '/guide/shinhan-exchange-rate-discount-guide/',
  'incheon-airport-lounge-free-card': '/guide/airport-lounge-free-entry-guide/',
  'overseas-roaming-how-to': '/guide/overseas-roaming-guide/',
  'overseas-esim-guide': '/guide/esim-roaming-usim-compare-guide/',
  'travel-insurance-comparison-site': '/guide/travel-insurance-comparison-guide/',
  'travel-insurance-flight-delay': '/guide/travel-insurance-flight-delay-guide/',
};

export const tipUrl = (slug: string) => GUIDE_PATH[slug] ?? RELATED_SITES.travelCouponTips;
