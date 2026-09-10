export type CategoryType = 'all' | 'resort' | 'europe' | 'asia' | 'flight';

export interface Deal {
  id: string;
  category: 'resort' | 'europe' | 'asia' | 'flight';
  title: string;
  badgeText?: string;
  location: string;
  country: string;
  countryFlag: string;
  rating: number;
  reviewCount: number;
  originalPrice: number;
  salePrice: number;
  discountRate: number;
  image: string;
  inclusions: string[];
  initialSeconds: number;
  isPopular?: boolean;
  highlightTag?: string;
  /**
   * 세시간전 스튜디오에서 이 상품으로 발급한 제휴 링크(https://3ha.in/r/…).
   * 없으면 예약 버튼은 신청 모달을 연다. 다른 상품용 링크를 돌려 쓰지 않는다 — 누른 상품과 다른 곳으로 가면 표시광고 문제가 된다.
   */
  affiliateUrl?: string;
  /** 링크가 넘어가는 판매처 (예: 아고다, 트립닷컴) */
  affiliatePartner?: string;
}

export interface SearchFilterState {
  destination: string;
  theme: string;
  period: string;
}

export interface ReservationPayload {
  dealTitle: string;
  name: string;
  contact: string;
  notes: string;
}
