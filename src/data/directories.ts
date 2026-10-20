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
    summary: '도쿄·오사카·후쿠오카 숙소와 입장권을 살펴보고 항공권까지 한 번에 검색하세요.',
    destinations: ['도쿄', '오사카', '후쿠오카'],
    image: '/assets/hero-travel.webp',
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
    image: '/assets/vietnam-danang.webp',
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
    image: '/assets/resort-bali.webp',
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
