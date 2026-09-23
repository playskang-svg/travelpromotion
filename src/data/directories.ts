import { PROMOTION_DEALS } from './deals';
import { TravelDirectory } from '../types';

// 다낭 사진은 로컬 자산이 없어 Unsplash를 직접 참조한다(deals.ts의 photo() 방식과 동일).
// 원본: https://unsplash.com/photos/a-bridge-over-a-river-WRvasYD88eM (Simon Van Rompaey, 다낭 바나힐 골든브릿지)
const VIETNAM_DIRECTORY_IMAGE = 'https://images.unsplash.com/photo-1663684591502-93887202a863?auto=format&fit=crop&w=800&q=75';

// 국가와 도시는 이 목록에 등록한다. 루트의 최신 목록과 상세 경로 연결은
// 이 데이터를 기준으로 만들어져, 새 도시를 추가할 때 별도 목록을 손으로 고칠 필요가 없다.
export const TRAVEL_DIRECTORIES: TravelDirectory[] = [
  {
    id: 'country-japan',
    path: '/japan/',
    level: 'country',
    name: '일본',
    eyebrow: 'JAPAN TRAVEL',
    title: '일본 여행 특가',
    summary: '도쿄·오사카·후쿠오카 숙소와 입장권을 살펴보고 항공권까지 한 번에 검색하세요.',
    destinations: ['도쿄', '오사카', '후쿠오카'],
    image: '/assets/hero-travel.jpg',
    updatedAt: '2026-09-11',
    dealIds: PROMOTION_DEALS.map((deal) => deal.id),
  },
  {
    id: 'country-vietnam',
    path: '/vietnam/',
    level: 'country',
    name: '베트남',
    eyebrow: 'VIETNAM TRAVEL',
    title: '베트남 다낭·하노이 여행 가이드',
    summary: '다낭·하노이 인기 볼거리와 무비자 체류·환전·유심 준비정보를 확인하고 항공권을 검색하세요.',
    destinations: ['다낭', '하노이'],
    image: VIETNAM_DIRECTORY_IMAGE,
    updatedAt: '2026-09-23',
    dealIds: [],
  },
  {
    id: 'country-bali',
    path: '/bali/',
    level: 'country',
    name: '발리',
    eyebrow: 'BALI TRAVEL',
    title: '발리 여행 가이드',
    summary: '우붓·울루와뚜·스미냑 인기 볼거리와 도착비자(VOA) 준비정보를 확인하고 항공권을 검색하세요.',
    destinations: ['우붓', '울루와뚜', '스미냑·쿠타'],
    image: '/assets/resort-bali.jpg',
    updatedAt: '2026-09-23',
    dealIds: [],
  },
];

export const SORTED_TRAVEL_DIRECTORIES = [...TRAVEL_DIRECTORIES].sort(
  (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
);

export const getDirectoryDealCount = (directory: TravelDirectory) => directory.dealIds.length;

export const getDirectoryLinkedDealCount = (directory: TravelDirectory) => {
  const dealIds = new Set(directory.dealIds);
  return PROMOTION_DEALS.filter((deal) => dealIds.has(deal.id) && deal.affiliateUrl).length;
};
