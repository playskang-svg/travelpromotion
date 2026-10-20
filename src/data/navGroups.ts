// Navbar, MobileDrawer, DirectoryHubPage 헤더가 공유하는 국가별 메가메뉴 구성.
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
    key: 'japan',
    label: '일본 할인코드',
    items: [
      { label: '도쿄 숙소 할인코드', href: '/japan/?cat=tokyo#promotions' },
      { label: '오사카 숙소 할인코드', href: '/japan/?cat=osaka#promotions' },
      { label: '후쿠오카 숙소 할인코드', href: '/japan/?cat=fukuoka#promotions' },
      { label: '유니버설 스튜디오 입장권', href: '/japan/?cat=ticket#promotions' },
      { label: '일본 특가 전체 보기', href: '/japan/#promotions' },
    ],
  },
  {
    key: 'vietnam',
    label: '베트남 가이드',
    items: [
      { label: '다낭 여행 가이드', href: '/vietnam/#danang' },
      { label: '하노이 여행 가이드', href: '/vietnam/#hanoi' },
      { label: '베트남 가이드 전체 보기', href: '/vietnam/' },
    ],
  },
  {
    key: 'bali',
    label: '발리 가이드',
    items: [
      { label: '우붓 여행 가이드', href: '/bali/#ubud' },
      { label: '울루와뚜·짐바란 가이드', href: '/bali/#uluwatu' },
      { label: '스미냑·쿠타 가이드', href: '/bali/#seminyak' },
      { label: '발리 가이드 전체 보기', href: '/bali/' },
    ],
  },
];
