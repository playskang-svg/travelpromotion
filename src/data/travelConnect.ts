import data from './travel-connect.json';

export interface TravelConnectItem {
  id: string;
  country: string;
  city: string;
  kind: 'package' | 'guide';
  shortTitle: string;
  highlights: string;
  productTitle: string;
  url: string;
  originalPrice: number | null;
  salePrice: number | null;
  feePercent: number | null;
  duration: string | null;
  departureDate: string | null;
  checkedAt: string;
  source: string;
}

export const TRAVEL_CONNECT_UPDATED_AT: string = data.updatedAt;
export const TRAVEL_CONNECT_ITEMS = data.items as TravelConnectItem[];

export const getTravelConnectItems = (ids: string[]): TravelConnectItem[] =>
  ids
    .map((id) => TRAVEL_CONNECT_ITEMS.find((item) => item.id === id))
    .filter((item): item is TravelConnectItem => Boolean(item));

/** 2026-11-15 같은 ISO 날짜를 '2026년 11월 15일'로 */
export const formatKoreanDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${y}년 ${m}월 ${d}일`;
};

export const formatWon = (value: number) => `${value.toLocaleString('ko-KR')}원`;

export const TRAVEL_CONNECT_DISCLOSURE =
  '이 영역의 링크는 네이버 쇼핑 커넥트·여행 커넥트 활동의 일환으로, 링크를 통해 예약이 이루어지면 일정액의 수수료를 제공받을 수 있습니다. 이용자에게 추가 비용은 없습니다.';
