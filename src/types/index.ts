export type DealCategory = 'tokyo' | 'osaka' | 'fukuoka' | 'ticket';
export type CategoryType = 'all' | DealCategory;

export interface Deal {
  id: string;
  category: DealCategory;
  title: string;
  badgeText?: string;
  location: string;
  country: string;
  countryFlag: string;
  image: string;
  /** 사진 촬영자 (Unsplash). 사진은 호텔이 아니라 그 지역 사진이다 */
  imageCredit?: string;
  /** 확인된 사실만 쓴다. 요금·잔여 수량처럼 판매처에서 바뀌는 값은 넣지 않는다 */
  inclusions: string[];
  /*
   * 아래는 판매처에서 확인한 실제 값이 있을 때만 채운다. 비어 있으면 카드에 표시하지 않는다.
   * 지어낸 정가·할인율·마감 카운트다운은 표시광고법상 거짓·과장 광고가 된다.
   */
  rating?: number;
  reviewCount?: number;
  originalPrice?: number;
  salePrice?: number;
  discountRate?: number;
  initialSeconds?: number;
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

export interface ReservationPayload {
  dealTitle: string;
  name: string;
  contact: string;
  notes: string;
}

export type DirectoryLevel = 'country' | 'city';

export interface TravelDirectory {
  /** 콘텐츠와 경로가 바뀌어도 유지하는 내부 식별자 */
  id: string;
  /** 공개 URL. 국가 아래에 도시를 두는 계층을 그대로 반영한다 */
  path: string;
  level: DirectoryLevel;
  parentId?: string;
  name: string;
  eyebrow: string;
  title: string;
  summary: string;
  destinations: string[];
  image: string;
  updatedAt: string;
  dealIds: string[];
}
