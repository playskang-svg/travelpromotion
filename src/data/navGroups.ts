// Navbar, MobileDrawer, DirectoryHubPage 헤더가 공유하는 메뉴 구성.
// 상품 유형(호텔·패키지 / 투어·입장권)과 국가·도시 허브를 함께 둔다.
// 새 국가/도시를 추가할 때 이 목록 하나만 고치면 데스크톱·모바일 메뉴에 모두 반영된다.
export interface NavGroupItem {
  label: string;
  href: string;
}

export interface NavGroup {
  key: string;
  label: string;
  items: NavGroupItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    key: 'hotel-package',
    label: '호텔·패키지',
    items: [
      { label: '도쿄·하코네 패키지', href: '/japan/#tc-tokyo' },
      { label: '오사카·교토 패키지', href: '/japan/#tc-osaka' },
      { label: '후쿠오카·유후인 온천 패키지', href: '/japan/#tc-fukuoka' },
      { label: '다낭·호이안 패키지', href: '/vietnam/#tc-danang' },
      { label: '하노이·하롱베이 패키지', href: '/vietnam/#tc-hanoi' },
      { label: '발리 패키지', href: '/bali/#tc-bali' },
      { label: '홍콩·마카오 패키지', href: '/hongkong/#tc-hongkong' },
      { label: '타이베이 패키지', href: '/taiwan/#tc-taipei' },
      { label: '일본 숙소 할인코드', href: '/japan/#promotions' },
      { label: '호텔 특가 예약 가이드 전체 보기', href: '/guide/hotel-deals-booking-guide/' },
    ],
  },
  {
    key: 'tour-ticket',
    label: '투어·입장권',
    items: [
      { label: '도쿄 후지산 가이드투어', href: '/japan/#tc-tokyo' },
      { label: '오사카·교토 버스 가이드투어', href: '/japan/#tc-osaka' },
      { label: '후쿠오카·유후인 버스 가이드투어', href: '/japan/#tc-fukuoka' },
      { label: '타이베이 예류·스펀 가이드투어', href: '/taiwan/#tc-taipei' },
      { label: '유니버설 스튜디오 입장권', href: '/japan/?cat=ticket#promotions' },
    ],
  },
  {
    key: 'destinations',
    label: '국가·도시',
    items: [
      { label: '일본 (도쿄·오사카·후쿠오카)', href: '/japan/' },
      { label: '베트남 (다낭·하노이)', href: '/vietnam/' },
      { label: '발리 (우붓·울루와뚜·스미냑)', href: '/bali/' },
      { label: '홍콩·마카오', href: '/hongkong/' },
      { label: '대만 (타이베이)', href: '/taiwan/' },
      { label: '여행지 전체 보기', href: '/#latest-directory-heading' },
    ],
  },
];
