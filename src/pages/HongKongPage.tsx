import React, { useCallback, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  CreditCard,
  ExternalLink,
  Globe2,
  MapPin,
  Plane,
  Smartphone,
} from 'lucide-react';
import { ReservationPayload } from '../types';
import { Navbar } from '../components/Navbar';
import { MobileDrawer } from '../components/MobileDrawer';
import { SearchWidget } from '../components/SearchWidget';
import { PartnerStrip } from '../components/PartnerStrip';
import { ReservationModal } from '../components/ReservationModal';
import { Footer } from '../components/Footer';
import { Toast, ToastMessage } from '../components/Toast';
import { FaqSection } from '../components/FaqSection';
import { TravelTipsSection } from '../components/TravelTipsSection';
import { TravelConnectSection } from '../components/TravelConnectSection';
import { HONGKONG_FAQS } from '../data/seo';
import { RELATED_SITES } from '../data/sites';

// 대표 이미지는 사이트 공용 히어로(public/assets/hero-travel.jpg)를 쓴다.
const HERO_IMAGE = '/assets/hero-travel.jpg';

const HONGKONG_PARTNERS = [
  { name: '트립닷컴 항공권', href: '#search-widget' },
  { name: '홍콩 여행 가이드', href: '#hongkong-sights' },
  { name: '마카오 여행 가이드', href: '#macau-sights' },
];

const HONGKONG_PREP_TIPS = [
  'overseas-esim-guide',
  'overseas-roaming-how-to',
  'shinhan-exchange-rate-discount',
  'travel-insurance-flight-delay',
];

const mapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const HONGKONG_QUICK_FACTS = [
  {
    icon: BadgeCheck,
    keywords: "무비자 · 입국",
    title: "무비자 최대 3개월, 입국신고서 폐지",
    description:
      "홍콩관광청 안내에 따르면 6개월 이상 유효한 대한민국 여권 소지자는 무비자로 최대 3개월까지 홍콩에 체류할 수 있습니다. 입국신고서는 2024년 10월 16일 폐지됐고, 입국 심사 후 받는 랜딩 슬립은 출국 때까지 보관하는 편이 안전합니다.",
    href: "https://www.discoverhongkong.com/kr/travel-guide/traveller-essentials/visa-information.html",
    linkLabel: "홍콩관광청 비자 안내",
    external: true,
  },
  {
    icon: CreditCard,
    keywords: "환전 · 교통카드",
    title: "홍콩달러(HKD)와 옥토퍼스 카드",
    description:
      "홍콩 화폐는 홍콩달러입니다. 지하철·버스·트램·스타페리와 편의점 결제까지 되는 충전식 옥토퍼스 카드를 쓰면 이동이 훨씬 편합니다. 마카오는 파타카(MOP)를 쓰며 홍콩달러를 받는 곳도 많습니다.",
    href: "/guide/hong-kong-entry-octopus-guide/",
    linkLabel: "홍콩 입국·옥토퍼스 가이드",
    external: false,
  },
  {
    icon: Smartphone,
    keywords: "유심 · 이심",
    title: "도착 전에 데이터 준비",
    description:
      "지도·번역·교통 앱을 바로 쓰려면 출국 전에 이심을 설치하거나 로밍을 설정해 두는 것이 좋습니다. 기종별 지원 여부와 설치 순서는 이심 가이드에서 확인하세요.",
    href: `${RELATED_SITES.travelCouponTips}/overseas-esim-guide`,
    linkLabel: "이심 설치 가이드 보기",
    external: true,
  },
  {
    icon: Plane,
    keywords: "홍콩 ↔ 마카오",
    title: "페리 또는 강주아오대교 버스",
    description:
      "홍콩 시내에서는 페리가, 공항 쪽에서는 강주아오대교 셔틀버스가 동선상 편합니다. 두 지역 사이에도 출입국 심사를 거치니 여권을 꼭 챙기세요.",
    href: "/guide/hong-kong-macau-transfer-guide/",
    linkLabel: "홍콩→마카오 이동 가이드",
    external: false,
  },
];

const HONGKONG_ATTRACTIONS = [
  {
    title: "빅토리아 피크",
    description: "피크트램으로 올라 홍콩섬과 빅토리아 하버를 한눈에 내려다보는 대표 전망 명소입니다.",
    map: "Victoria Peak Hong Kong",
  },
  {
    title: "침사추이 해변 산책로",
    description: "구룡 쪽 해안 산책로에서 홍콩섬 스카이라인 야경을 정면으로 볼 수 있습니다.",
    map: "Tsim Sha Tsui Promenade Hong Kong",
  },
  {
    title: "스타페리",
    description: "침사추이와 홍콩섬을 잇는 오래된 페리로, 짧은 시간에 하버 풍경을 즐길 수 있습니다.",
    map: "Star Ferry Pier Tsim Sha Tsui",
  },
  {
    title: "센트럴·소호 에스컬레이터",
    description: "언덕 위 소호 골목으로 이어지는 긴 옥외 에스컬레이터와 주변 카페·식당가입니다.",
    map: "Central Mid-Levels Escalator Hong Kong",
  },
];

const MACAU_ATTRACTIONS = [
  {
    title: "성바울성당 유적",
    description: "마카오를 대표하는 성당 정면 유적으로, 마카오 역사지구(유네스코 세계유산)의 상징입니다.",
    map: "Ruins of St. Paul's Macau",
  },
  {
    title: "세나도 광장",
    description: "물결무늬 바닥 타일과 포르투갈풍 건물이 둘러싼 마카오 구시가지 중심 광장입니다.",
    map: "Senado Square Macau",
  },
  {
    title: "타이파 빌리지",
    description: "좁은 골목에 식당과 디저트 가게가 모여 있어 에그타르트·간식 투어 코스로 많이 찾습니다.",
    map: "Taipa Village Macau",
  },
  {
    title: "코타이 스트립",
    description: "대형 리조트 호텔이 모여 있는 지역으로, 야경과 쇼·쇼핑을 함께 즐길 수 있습니다.",
    map: "Cotai Strip Macau",
  },
];

// 여행할인백과 /guide/ 정적 준비 글
const HONGKONG_GUIDES = [
  { title: "홍콩 입국 절차 2026, 입국신고서 폐지 이후 준비물과 옥토퍼스 카드", href: "/guide/hong-kong-entry-octopus-guide/" },
  { title: "홍콩에서 마카오 가는 법, 페리와 강주아오대교 버스 비교와 환전 팁", href: "/guide/hong-kong-macau-transfer-guide/" },
];

export const HongKongPage: React.FC = () => {
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [modalState, setModalState] = useState<{ isOpen: boolean; dealTitle: string }>({
    isOpen: false,
    dealTitle: '',
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((text: string, type: ToastMessage['type'] = 'info') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const handleReservationSubmit = (payload: ReservationPayload) => {
    addToast(`'${payload.name}' 님의 알림 신청이 접수되었습니다!`, 'success');
  };

  const openSubscribe = () =>
    setModalState({ isOpen: true, dealTitle: '홍콩·마카오 특가 얼리버드 알림' });

  return (
    <>
      <div className="ambient-layer" aria-hidden="true">
        <div className="ambient-glow glow-top-left"></div>
        <div className="ambient-glow glow-center-right"></div>
      </div>

      <Navbar dealCount={0} onOpenSubscribe={openSubscribe} onOpenMobileMenu={() => setIsMobileDrawerOpen(true)} />

      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        onOpenSubscribe={openSubscribe}
        likedCount={0}
        dealCount={0}
        onScrollToLikes={() => {}}
        showLikedButton={false}
      />

      <nav className="directory-breadcrumb" aria-label="여행할인백과 현재 위치">
        <div className="container">
          <a href="/"><Globe2 size={15} /> 여행할인백과</a>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">홍콩·마카오</span>
        </div>
      </nav>

      <main>
        <section className="hero-section" id="hero">
          <div className="hero-bg-wrapper">
            <img src={HERO_IMAGE} alt="여행할인백과 여행 대표 이미지" className="hero-bg-img" />
            <div className="hero-gradient-overlay"></div>
          </div>

          <div className="container hero-content">
            <span className="hero-eyebrow"><Globe2 size={14} /> HONG KONG · MACAU TRAVEL GUIDE</span>
            <h1 className="hero-title">
              홍콩·마카오 여행 가이드,<br />
              <span className="text-gradient">입국 준비와 이동 정보</span>를 한곳에서
            </h1>
            <p className="hero-subtitle">
              빅토리아 하버 야경의 홍콩과 성바울성당 유적의 마카오, 무비자 체류·랜딩 슬립·옥토퍼스 카드 준비와 두 도시 이동 방법을 확인하고 원하는 일정의 항공권을 바로 검색하세요.
            </p>

            <SearchWidget />

            <div className="stats-ribbon">
              <div className="stat-pill">
                <BadgeCheck size={16} color="#34d399" style={{ marginBottom: 4 }} />
                <strong className="stat-num">3개월</strong>
                <span className="stat-desc">홍콩 무비자 최대 체류</span>
              </div>
              <div className="stat-pill">
                <Plane size={16} color="#38bdf8" style={{ marginBottom: 4 }} />
                <strong className="stat-num">HKG</strong>
                <span className="stat-desc">홍콩국제공항 코드</span>
              </div>
              <div className="stat-pill">
                <MapPin size={16} color="#fbbf24" style={{ marginBottom: 4 }} />
                <strong className="stat-num">2곳</strong>
                <span className="stat-desc">홍콩 · 마카오 가이드</span>
              </div>
              <div className="stat-pill">
                <CreditCard size={16} color="#a855f7" style={{ marginBottom: 4 }} />
                <strong className="stat-num">HKD · MOP</strong>
                <span className="stat-desc">홍콩달러 · 파타카</span>
              </div>
            </div>
          </div>
        </section>

        <PartnerStrip partners={HONGKONG_PARTNERS} />

        <TravelConnectSection
          title="홍콩·마카오 호텔 포함 패키지 (여행커넥트)"
          description="홍콩 단독 2박 4일과 마카오 1박을 묶은 3박 4일 패키지를 비교해 보세요."
          groups={[
            { id: 'tc-hongkong', label: '홍콩 · 마카오', ids: ['hk-pkg-2n4d', 'hk-pkg-macau'] },
          ]}
        />

        <section className="information-category-section" id="hongkong-quick-facts" aria-labelledby="hongkong-quick-facts-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">출발 전 확인</span>
                <h2 id="hongkong-quick-facts-heading">홍콩·마카오 여행 준비정보</h2>
              </div>
              <p>비자·환전·유심까지 출국 전에 확인할 내용을 모았습니다. 최종 확인 2026년 10월 9일.</p>
            </div>

            <div className="information-category-grid">
              {HONGKONG_QUICK_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <a
                    className="information-category-card"
                    href={fact.href}
                    key={fact.title}
                    {...(fact.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="information-category-icon"><Icon size={22} /></span>
                    <span className="information-category-keywords">{fact.keywords}</span>
                    <strong>{fact.title}</strong>
                    <p>{fact.description}</p>
                    <span className="information-category-link">
                      {fact.linkLabel} {fact.external ? <ExternalLink size={15} /> : <ArrowRight size={15} />}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="information-category-section" id="hongkong-sights" aria-labelledby="hongkong-sights-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">HONG KONG</span>
                <h2 id="hongkong-sights-heading">홍콩 인기 볼거리</h2>
              </div>
              <p>빅토리아 하버 야경부터 피크까지, 홍콩 여행에서 많이 찾는 장소를 모았습니다.</p>
            </div>

            <div className="information-category-grid">
              {HONGKONG_ATTRACTIONS.map((item) => (
                <a
                  className="information-category-card"
                  href={mapsUrl(item.map)}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.title}
                >
                  <span className="information-category-icon"><MapPin size={22} /></span>
                  <span className="information-category-keywords">홍콩</span>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                  <span className="information-category-link">
                    지도에서 위치 보기 <ExternalLink size={15} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="information-category-section" id="macau-sights" aria-labelledby="macau-sights-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">MACAU</span>
                <h2 id="macau-sights-heading">마카오 인기 볼거리</h2>
              </div>
              <p>세계유산 구시가지부터 타이파 골목까지, 마카오 여행에서 많이 찾는 장소를 모았습니다.</p>
            </div>

            <div className="information-category-grid">
              {MACAU_ATTRACTIONS.map((item) => (
                <a
                  className="information-category-card"
                  href={mapsUrl(item.map)}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.title}
                >
                  <span className="information-category-icon"><MapPin size={22} /></span>
                  <span className="information-category-keywords">마카오</span>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                  <span className="information-category-link">
                    지도에서 위치 보기 <ExternalLink size={15} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="information-category-section" id="hongkong-guides" aria-labelledby="hongkong-guides-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">준비 가이드</span>
                <h2 id="hongkong-guides-heading">홍콩·마카오 준비 가이드</h2>
              </div>
              <p>입국 절차와 이동 준비를 한 편씩 자세히 정리한 글입니다.</p>
            </div>

            <div className="information-category-grid">
              {HONGKONG_GUIDES.map((g) => (
                <a className="information-category-card" href={g.href} key={g.href}>
                  <span className="information-category-icon"><BadgeCheck size={22} /></span>
                  <span className="information-category-keywords">준비 가이드</span>
                  <strong>{g.title}</strong>
                  <span className="information-category-link">
                    가이드 읽기 <ArrowRight size={15} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <TravelTipsSection
          id="hongkong-travel-tips"
          eyebrow="홍콩 가기 전 준비"
          title="데이터와 환전, 출발 전 준비 꿀팁"
          description="홍콩달러 결제와 트래블카드, 현지에서 쓸 데이터, 항공편 지연 대비까지 출국 전에 확인할 내용입니다."
          slugs={HONGKONG_PREP_TIPS}
        />

        <FaqSection
          id="hongkong-travel-faq"
          eyebrow="홍콩·마카오 여행 정보"
          title="홍콩·마카오 여행 자주 묻는 질문"
          description="무비자 체류와 입국 절차, 두 도시 이동 전에 확인할 내용을 모았습니다. 최종 확인 2026년 10월 9일."
          items={HONGKONG_FAQS}
        />
      </main>

      <Footer deals={[]} />

      <ReservationModal
        isOpen={modalState.isOpen}
        dealTitle={modalState.dealTitle}
        onClose={() => setModalState({ isOpen: false, dealTitle: '' })}
        onSubmit={handleReservationSubmit}
      />

      <Toast toasts={toasts} />
    </>
  );
};
