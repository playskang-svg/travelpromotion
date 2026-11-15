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
import { TAIWAN_FAQS } from '../data/seo';
import { RELATED_SITES } from '../data/sites';

// 대표 이미지는 사이트 공용 히어로(public/assets/hero-travel.jpg)를 쓴다.
const HERO_IMAGE = '/assets/hero-travel.jpg';

const TAIWAN_PARTNERS = [
  { name: '트립닷컴 항공권', href: '#search-widget' },
  { name: '타이베이 여행 가이드', href: '#taipei-sights' },
  { name: '대만 근교 가이드', href: '#taiwan-daytrip' },
];

const TAIWAN_PREP_TIPS = [
  'overseas-esim-guide',
  'overseas-roaming-how-to',
  'shinhan-exchange-rate-discount',
  'travel-insurance-flight-delay',
];

const mapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const TAIWAN_QUICK_FACTS = [
  {
    icon: BadgeCheck,
    keywords: "무비자 · 입국신고",
    title: "무비자 90일, 온라인 입국신고서(TWAC)",
    description:
      "한국 여권은 관광 목적 90일까지 무비자 체류가 가능합니다. 2025년 10월 1일부터 입국 전 3일 이내에 온라인 입국신고서(TWAC)를 무료로 작성해야 합니다.",
    href: "https://twac.immigration.gov.tw/",
    linkLabel: "TWAC 공식 사이트",
    external: true,
  },
  {
    icon: CreditCard,
    keywords: "환전 · 교통카드",
    title: "대만달러(TWD)와 이지카드",
    description:
      "대만 화폐는 대만달러입니다. 야시장·작은 식당은 현금 위주인 곳이 많고, 지하철·버스·편의점 결제는 충전식 이지카드(悠遊卡) 하나로 해결할 수 있습니다.",
    href: "/guide/taiwan-twac-arrival-card-guide/",
    linkLabel: "TWAC·이지카드 가이드",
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
    keywords: "항공 · 공항",
    title: "타오위안 또는 쑹산 공항",
    description:
      "타오위안공항은 공항철도 직통열차로 타이베이 메인역까지 이어지고, 쑹산공항은 시내와 붙어 있어 이동이 짧습니다. 원하는 출발지·날짜로 바로 검색해보세요.",
    href: "#search-widget",
    linkLabel: "항공권 검색으로 이동",
    external: false,
  },
];

const TAIPEI_ATTRACTIONS = [
  {
    title: "타이베이 101",
    description: "타이베이를 대표하는 초고층 빌딩으로, 전망대와 주변 신이 지구 쇼핑가가 함께 있습니다.",
    map: "Taipei 101",
  },
  {
    title: "국립고궁박물원",
    description: "중국 역대 왕조의 유물을 대규모로 소장한 박물관으로, 타이베이 대표 관람 명소입니다.",
    map: "National Palace Museum Taipei",
  },
  {
    title: "스린 야시장",
    description: "타이베이 최대 규모로 꼽히는 야시장으로, 길거리 음식과 쇼핑을 함께 즐길 수 있습니다.",
    map: "Shilin Night Market Taipei",
  },
  {
    title: "시먼딩",
    description: "젊은 층이 많이 찾는 번화가로, 숙소·식당·쇼핑이 모여 있어 여행 거점으로도 많이 씁니다.",
    map: "Ximending Taipei",
  },
];

const DAYTRIP_ATTRACTIONS = [
  {
    title: "지우펀",
    description: "홍등이 걸린 계단식 골목과 찻집으로 유명한 산간 마을로, 저녁 무렵 풍경을 보러 많이 찾습니다.",
    map: "Jiufen Old Street",
  },
  {
    title: "스펀",
    description: "기찻길 옆에서 소원을 적은 천등을 날리는 체험으로 잘 알려진 작은 마을입니다.",
    map: "Shifen Old Street",
  },
  {
    title: "예류 지질공원",
    description: "바람과 파도가 깎아 만든 버섯 모양 바위들이 늘어선 해안 지질공원입니다.",
    map: "Yehliu Geopark",
  },
  {
    title: "단수이",
    description: "강과 바다가 만나는 항구 마을로, 노을 명소와 옛 거리가 있어 반나절 코스로 좋습니다.",
    map: "Tamsui Old Street",
  },
];

// 여행할인백과 /guide/ 정적 준비 글
const TAIWAN_GUIDES = [
  { title: "대만 온라인 입국신고서(TWAC) 작성법과 타이베이 도착 후 준비", href: "/guide/taiwan-twac-arrival-card-guide/" },
];

export const TaiwanPage: React.FC = () => {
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
    setModalState({ isOpen: true, dealTitle: '대만 특가 얼리버드 알림' });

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
          <span aria-current="page">대만</span>
        </div>
      </nav>

      <main>
        <section className="hero-section" id="hero">
          <div className="hero-bg-wrapper">
            <img src={HERO_IMAGE} alt="여행할인백과 여행 대표 이미지" className="hero-bg-img" />
            <div className="hero-gradient-overlay"></div>
          </div>

          <div className="container hero-content">
            <span className="hero-eyebrow"><Globe2 size={14} /> TAIWAN TRAVEL GUIDE</span>
            <h1 className="hero-title">
              타이베이·대만 여행 가이드,<br />
              <span className="text-gradient">입국 준비와 근교 정보</span>를 한곳에서
            </h1>
            <p className="hero-subtitle">
              101빌딩과 야시장의 타이베이, 지우펀·스펀·예류 근교 여행지, 무비자 90일과 온라인 입국신고서(TWAC) 준비정보를 확인하고 원하는 일정의 항공권을 바로 검색하세요.
            </p>

            <SearchWidget />

            <div className="stats-ribbon">
              <div className="stat-pill">
                <BadgeCheck size={16} color="#34d399" style={{ marginBottom: 4 }} />
                <strong className="stat-num">90일</strong>
                <span className="stat-desc">한국 여권 무비자 체류</span>
              </div>
              <div className="stat-pill">
                <Plane size={16} color="#38bdf8" style={{ marginBottom: 4 }} />
                <strong className="stat-num">TPE · TSA</strong>
                <span className="stat-desc">타오위안·쑹산 공항코드</span>
              </div>
              <div className="stat-pill">
                <MapPin size={16} color="#fbbf24" style={{ marginBottom: 4 }} />
                <strong className="stat-num">2곳</strong>
                <span className="stat-desc">타이베이 · 근교 가이드</span>
              </div>
              <div className="stat-pill">
                <CreditCard size={16} color="#a855f7" style={{ marginBottom: 4 }} />
                <strong className="stat-num">TWD</strong>
                <span className="stat-desc">대만달러 환전 안내</span>
              </div>
            </div>
          </div>
        </section>

        <PartnerStrip partners={TAIWAN_PARTNERS} />

        <TravelConnectSection
          title="타이베이 패키지·가이드투어 (여행커넥트)"
          description="예류·스펀·지우펀을 한 번에 도는 패키지와 1일 버스 가이드투어를 골랐습니다."
          groups={[
            { id: 'tc-taipei', label: '타이베이 · 예류 · 스펀 · 지우펀', ids: ['tw-pkg-taipei5d', 'tw-guide-yehliu'] },
          ]}
        />

        <section className="information-category-section" id="taiwan-quick-facts" aria-labelledby="taiwan-quick-facts-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">출발 전 확인</span>
                <h2 id="taiwan-quick-facts-heading">대만 여행 준비정보</h2>
              </div>
              <p>비자·환전·유심까지 출국 전에 확인할 내용을 모았습니다. 최종 확인 2026년 10월 9일.</p>
            </div>

            <div className="information-category-grid">
              {TAIWAN_QUICK_FACTS.map((fact) => {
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

        <section className="information-category-section" id="taipei-sights" aria-labelledby="taipei-sights-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">TAIPEI</span>
                <h2 id="taipei-sights-heading">타이베이 인기 볼거리</h2>
              </div>
              <p>101빌딩부터 야시장까지, 타이베이 여행에서 많이 찾는 장소를 모았습니다.</p>
            </div>

            <div className="information-category-grid">
              {TAIPEI_ATTRACTIONS.map((item) => (
                <a
                  className="information-category-card"
                  href={mapsUrl(item.map)}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.title}
                >
                  <span className="information-category-icon"><MapPin size={22} /></span>
                  <span className="information-category-keywords">타이베이</span>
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

        <section className="information-category-section" id="taiwan-daytrip" aria-labelledby="taiwan-daytrip-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">DAY TRIP</span>
                <h2 id="taiwan-daytrip-heading">타이베이 근교 인기 볼거리</h2>
              </div>
              <p>예류·스펀·지우펀처럼 하루 코스로 묶어 다니는 근교 여행지를 모았습니다.</p>
            </div>

            <div className="information-category-grid">
              {DAYTRIP_ATTRACTIONS.map((item) => (
                <a
                  className="information-category-card"
                  href={mapsUrl(item.map)}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.title}
                >
                  <span className="information-category-icon"><MapPin size={22} /></span>
                  <span className="information-category-keywords">근교</span>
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

        <section className="information-category-section" id="taiwan-guides" aria-labelledby="taiwan-guides-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">준비 가이드</span>
                <h2 id="taiwan-guides-heading">대만 준비 가이드</h2>
              </div>
              <p>입국 절차와 이동 준비를 한 편씩 자세히 정리한 글입니다.</p>
            </div>

            <div className="information-category-grid">
              {TAIWAN_GUIDES.map((g) => (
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
          id="taiwan-travel-tips"
          eyebrow="대만 가기 전 준비"
          title="데이터와 환전, 출발 전 준비 꿀팁"
          description="대만달러 환전과 트래블카드, 현지에서 쓸 데이터, 항공편 지연 대비까지 출국 전에 확인할 내용입니다."
          slugs={TAIWAN_PREP_TIPS}
        />

        <FaqSection
          id="taiwan-travel-faq"
          eyebrow="대만 여행 정보"
          title="대만 여행 자주 묻는 질문"
          description="무비자 체류와 온라인 입국신고, 환전 전에 확인할 내용을 모았습니다. 최종 확인 2026년 10월 9일."
          items={TAIWAN_FAQS}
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
