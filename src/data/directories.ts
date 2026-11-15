import { PROMOTION_DEALS } from './deals';
import { TravelDirectory } from '../types';

export const TRAVEL_DIRECTORIES: TravelDirectory[] = [
  {
    id: 'country-japan',
    path: '/japan/',
    level: 'country',
    name: '일본',
    eyebrow: 'JAPAN TRAVEL',
    title: '일본 여행 특가',
    summary: '도쿄·오사카·후쿠오카 숙소·온천 패키지·가이드투어와 입장권을 살펴보고 항공권까지 한 번에 검색하세요.',
    destinations: ['도쿄', '오사카', '후쿠오카'],
    image: '/assets/hero-travel.webp',
    updatedAt: '2026-11-15',
    dealIds: PROMOTION_DEALS.map((deal) => deal.id),
  },
  {
    id: 'country-vietnam',
    path: '/vietnam/',
    level: 'country',
    name: '베트남',
    eyebrow: 'VIETNAM TRAVEL',
    title: '베트남 다낭·하노이 여행 가이드',
    summary: '다낭·하노이 호텔 포함 패키지와 인기 볼거리, 무비자 체류·환전·유심 준비정보를 확인하고 항공권을 검색하세요.',
    destinations: ['다낭', '하노이'],
    image: '/assets/vietnam-danang.webp',
    updatedAt: '2026-11-15',
    dealIds: [],
  },
  {
    id: 'country-bali',
    path: '/bali/',
    level: 'country',
    name: '발리',
    eyebrow: 'BALI TRAVEL',
    title: '발리 여행 가이드',
    summary: '발리 패키지와 우붓·울루와뚜·스미냑 인기 볼거리, 도착비자(VOA) 준비정보를 확인하고 항공권을 검색하세요.',
    destinations: ['우붓', '울루와뚜', '스미냑·쿠타'],
    image: '/assets/resort-bali.webp',
    updatedAt: '2026-11-15',
    dealIds: [],
  },
  {
    id: 'country-hongkong',
    path: '/hongkong/',
    level: 'country',
    name: '홍콩·마카오',
    eyebrow: 'HONG KONG TRAVEL',
    title: '홍콩·마카오 여행 가이드',
    summary: '홍콩·마카오 입국 준비와 옥토퍼스 카드, 호텔 포함 패키지, 항공권 검색을 한곳에서 확인하세요.',
    destinations: ['홍콩', '마카오'],
    image: '/assets/hero-travel.webp',
    updatedAt: '2026-11-15',
    dealIds: [],
  },
  {
    id: 'country-taiwan',
    path: '/taiwan/',
    level: 'country',
    name: '대만',
    eyebrow: 'TAIWAN TRAVEL',
    title: '대만 타이베이 여행 가이드',
    summary: '타이베이·지우펀·스펀 준비정보와 패키지·가이드투어, 항공권 검색을 한곳에서 확인하세요.',
    destinations: ['타이베이', '지우펀', '스펀'],
    image: '/assets/hero-travel.webp',
    updatedAt: '2026-11-15',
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
