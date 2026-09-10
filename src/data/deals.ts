import { Deal } from '../types';

export const PROMOTION_DEALS: Deal[] = [
  {
    id: 'deal-bali',
    category: 'resort',
    title: '더 로열 피타 마하 프라이빗 럭셔리 인피니티 풀빌라 4박',
    badgeText: '슈퍼 얼리버드',
    location: '인도네시아 발리 우붓',
    country: '인도네시아',
    countryFlag: '🇮🇩',
    rating: 4.96,
    reviewCount: 1240,
    originalPrice: 2850000,
    salePrice: 1197000,
    discountRate: 58,
    image: '/assets/resort-bali.jpg',
    inclusions: [
      '전 일정 프라이빗 조식 & 플로팅 브런치 포함',
      '럭셔리 아유르베다 스파 90분 2인 무료',
      '공항 ↔ 리조트 프라이빗 왕복 픽업 서비스'
    ],
    initialSeconds: 4 * 3600 + 32 * 60 + 18,
    isPopular: true,
    highlightTag: '마감임박 3객실'
  },
  {
    id: 'deal-paris',
    category: 'europe',
    title: '루브르 & 에펠탑 테라스 부티크 호텔 패키지 5박',
    badgeText: '파리 로맨틱 특가',
    location: '프랑스 파리 7구 에펠탑',
    country: '프랑스',
    countryFlag: '🇫🇷',
    rating: 4.98,
    reviewCount: 850,
    originalPrice: 3490000,
    salePrice: 1919500,
    discountRate: 45,
    image: '/assets/city-paris.jpg',
    inclusions: [
      '프라이빗 센강 디너 크루즈 2인 티켓',
      '루브르 & 오르세 미술관 패스트트랙 패스',
      '에펠탑 테라스 샴페인 웰컴 세트'
    ],
    initialSeconds: 8 * 3600 + 15 * 60 + 40,
    isPopular: true,
    highlightTag: '추천 베스트'
  },
  {
    id: 'deal-japan',
    category: 'asia',
    title: '후지산 오션뷰 프라이빗 온천 럭셔리 료칸 & 미식 가이세키 3박',
    badgeText: '온천 힐링 특가',
    location: '일본 시즈오카 / 이즈 반도',
    country: '일본',
    countryFlag: '🇯🇵',
    rating: 4.95,
    reviewCount: 2100,
    originalPrice: 2100000,
    salePrice: 798000,
    discountRate: 62,
    image: '/assets/hero-travel.jpg',
    inclusions: [
      '최고급 와규 & 랍스터 가이세키 코스 석식 2회',
      '노천 히노끼 온천탕 24시간 전용 이용권',
      '신칸센 주요역 리무진 무료 송영'
    ],
    initialSeconds: 11 * 3600 + 49 * 60 + 5,
    isPopular: true,
    highlightTag: '최고 평점'
  },
  {
    id: 'deal-danang',
    category: 'resort',
    title: '인터컨티넨탈 다낭 썬 페닌슐라 프라이빗 비치 빌라 3박',
    badgeText: '초특가 리조트',
    location: '베트남 다낭 손짜 반도',
    country: '베트남',
    countryFlag: '🇻🇳',
    rating: 4.92,
    reviewCount: 1680,
    originalPrice: 2400000,
    salePrice: 960000,
    discountRate: 60,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    inclusions: [
      '클럽 라운지 올데이 애프터눈 티 & 카나페',
      '프라이빗 비치 수상 액티비티 전용 이용',
      '라 메종 1888 미슐랭 레스토랑 바우처'
    ],
    initialSeconds: 6 * 3600 + 12 * 60 + 30,
    isPopular: false,
    highlightTag: '가성비 최고'
  },
  {
    id: 'deal-flight-europe',
    category: 'flight',
    title: '대한항공 / 에어프랑스 파리·로마·바르셀로나 직항 얼리버드 왕복',
    badgeText: '프리미엄 항공',
    location: '인천 ↔ 서유럽 직항 전 노선',
    country: '유럽 전역',
    countryFlag: '🇪🇺',
    rating: 4.91,
    reviewCount: 940,
    originalPrice: 1890000,
    salePrice: 980000,
    discountRate: 48,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
    inclusions: [
      '무료 수하물 23kg 2개 포함 (총 46kg)',
      '출발 30일 전까지 일정 변경 수수료 1회 면제',
      '기내 무료 와이파이 바우처 제공'
    ],
    initialSeconds: 15 * 3600 + 20 * 60 + 0,
    isPopular: true,
    highlightTag: '좌석 한정 특가'
  },
  {
    id: 'deal-swiss',
    category: 'europe',
    title: '스위스 융프라우 & 체르마트 마테호른 파노라마 샬레 5박',
    badgeText: '알프스 낭만',
    location: '스위스 인터라켄 & 체르마트',
    country: '스위스',
    countryFlag: '🇨🇭',
    rating: 4.99,
    reviewCount: 760,
    originalPrice: 4200000,
    salePrice: 2268000,
    discountRate: 46,
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    inclusions: [
      '스위스 트래블 패스 1등석 6일권 포함',
      '융프라우요흐 산악열차 VIP 왕복 탑승권',
      '알프스 글라시어 익스프레스 파노라마 예약석'
    ],
    initialSeconds: 9 * 3600 + 44 * 60 + 10,
    isPopular: false,
    highlightTag: '프리미엄 투어'
  }
];
