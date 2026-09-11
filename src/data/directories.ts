import { PROMOTION_DEALS } from './deals';
import { TravelDirectory } from '../types';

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
];

export const SORTED_TRAVEL_DIRECTORIES = [...TRAVEL_DIRECTORIES].sort(
  (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
);

export const getDirectoryDealCount = (directory: TravelDirectory) => directory.dealIds.length;

export const getDirectoryLinkedDealCount = (directory: TravelDirectory) => {
  const dealIds = new Set(directory.dealIds);
  return PROMOTION_DEALS.filter((deal) => dealIds.has(deal.id) && deal.affiliateUrl).length;
};
