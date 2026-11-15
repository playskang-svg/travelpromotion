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
import { BALI_FAQS } from '../data/seo';
import { RELATED_SITES } from '../data/sites';

const HERO_IMAGE = '/assets/resort-bali.webp';

const BALI_PARTNERS = [
  { name: '트립닷컴 항공권', href: '#search-widget' },
  { name: '우붓 여행 가이드', href: '#ubud' },
  { name: '울루와뚜 여행 가이드', href: '#uluwatu' },
];

const BALI_PREP_TIPS = [
  'overseas-esim-guide',
  'overseas-roaming-how-to',
  'travel-insurance-comparison-site',
  'travel-insurance-flight-delay',
];

// 구글맵 검색 링크. 특정 상품(호텔·투어) 딥링크는 세시간전 스튜디오에서 실제 발급한
// 링크가 생기기 전까지 걸지 않는다 — 대신 위치 확인이 실제로 되는 곳으로 연결한다.
const mapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const BALI_QUICK_FACTS = [
  {
    icon: BadgeCheck,
    keywords: '도착비자 · e-VOA',
    title: '한국은 무비자 대상국이 아님',
    description:
      '한국 국적자는 인도네시아 무비자 대상이 아니며, 관광 목적이라도 도착비자(VOA) 또는 전자도착비자(e-VOA)가 필요합니다. 최초 체류기간은 30일이며, 만료 전 현지에서 1회 연장하면 최대 60일까지 머물 수 있습니다.',
    href: 'https://kr.trip.com/guide/info/indonesia-entry-visa.html',
    linkLabel: '비자 발급 방법 자세히 보기',
    external: true,
  },
  {
    icon: CreditCard,
    keywords: '환전 · 통화',
    title: '화폐 단위는 루피아(IDR)',
    description:
      '루피아는 자릿수가 커서(예: 100,000루피아 단위) 결제·환전 시 0의 개수를 헷갈리기 쉽습니다. 결제 전 금액 표시를 한 번 더 확인하는 습관이 필요합니다.',
    href: 'https://wise.com/us/currency-converter/idr-to-krw-rate',
    linkLabel: '실시간 환율 계산기',
    external: true,
  },
  {
    icon: Smartphone,
    keywords: '유심 · 이심',
    title: '공항·시내에서 유심 구매 가능',
    description:
      '응우라라이 국제공항이나 시내 통신사 대리점에서 현지 유심을 구매할 수 있고, 이심 지원 기종이라면 출국 전 미리 설치해 두면 도착 즉시 데이터를 쓸 수 있습니다.',
    href: `${RELATED_SITES.travelCouponTips}/overseas-esim-guide`,
    linkLabel: '이심 설치 가이드 보기',
    external: true,
  },
  {
    icon: Plane,
    keywords: '항공 · 직항',
    title: '인천-발리 직항 노선 있음',
    description:
      '대한항공·제주항공 등이 인천-발리(응우라라이 국제공항, DPS) 직항을 운항합니다. 비행시간은 편도 약 7시간 안팎입니다. 원하는 날짜로 바로 검색해보세요.',
    href: '#search-widget',
    linkLabel: '항공권 검색으로 이동',
    external: false,
  },
];

const UBUD_ATTRACTIONS = [
  {
    title: '테갈랄랑 라이스테라스',
    description: '우붓 북쪽의 계단식 논 경관으로, 발리를 대표하는 사진 명소 중 하나입니다.',
    map: 'Tegalalang Rice Terrace Ubud Bali',
  },
  {
    title: '우붓 몽키 포레스트',
    description: '야생 원숭이가 서식하는 숲 보호구역으로, 힌두 사원과 함께 산책로가 조성되어 있습니다.',
    map: 'Sacred Monkey Forest Sanctuary Ubud Bali',
  },
  {
    title: '우붓 왕궁 · 시장',
    description: '전통 건축을 볼 수 있는 왕궁과 그 앞 재래시장, 공예품 거리가 이어집니다.',
    map: 'Ubud Palace Bali',
  },
];

const ULUWATU_ATTRACTIONS = [
  {
    title: '울루와뚜 사원',
    description: '해안 절벽 위에 세워진 힌두 사원으로, 저녁 께짝(Kecak) 댄스 공연과 선셋 명소로 유명합니다.',
    map: 'Uluwatu Temple Bali',
  },
  {
    title: '짐바란 해산물 디너',
    description: '백사장 위 좌석에서 즐기는 해산물 디너로 잘 알려진 해변 지역입니다.',
    map: 'Jimbaran Beach Bali',
  },
];

const SEMINYAK_ATTRACTIONS = [
  {
    title: '스미냑 해변',
    description: '고급 리조트와 비치클럽이 모여 있는 해변으로, 선셋 시간대에 특히 붐빕니다.',
    map: 'Seminyak Beach Bali',
  },
  {
    title: '쿠타 해변',
    description: '서핑 스팟과 번화한 상권으로 잘 알려진 발리 남부 대표 해변입니다.',
    map: 'Kuta Beach Bali',
  },
];

export const BaliPage: React.FC = () => {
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
    setModalState({ isOpen: true, dealTitle: '발리 특가 얼리버드 알림' });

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
          <span aria-current="page">발리</span>
        </div>
      </nav>

      <main>
        <section className="hero-section" id="hero">
          <div className="hero-bg-wrapper">
            <img src={HERO_IMAGE} alt="발리 리조트 풍경" className="hero-bg-img" />
            <div className="hero-gradient-overlay"></div>
          </div>

          <div className="container hero-content">
            <span className="hero-eyebrow"><Globe2 size={14} /> BALI TRAVEL GUIDE</span>
            <h1 className="hero-title">
              발리 여행 가이드,<br />
              <span className="text-gradient">도착비자 준비와 항공권 검색</span>을 한곳에서
            </h1>
            <p className="hero-subtitle">
              우붓·울루와뚜·스미냑의 인기 볼거리와 도착비자(VOA) 준비정보를 확인하고
              원하는 일정의 항공권을 바로 검색하세요.
            </p>

            <SearchWidget />

            <div className="stats-ribbon">
              <div className="stat-pill">
                <BadgeCheck size={16} color="#34d399" style={{ marginBottom: 4 }} />
                <strong className="stat-num">VOA 필요</strong>
                <span className="stat-desc">도착비자 30일(1회 연장 60일)</span>
              </div>
              <div className="stat-pill">
                <Plane size={16} color="#38bdf8" style={{ marginBottom: 4 }} />
                <strong className="stat-num">DPS</strong>
                <span className="stat-desc">응우라라이 국제공항</span>
              </div>
              <div className="stat-pill">
                <MapPin size={16} color="#fbbf24" style={{ marginBottom: 4 }} />
                <strong className="stat-num">3곳</strong>
                <span className="stat-desc">우붓 · 울루와뚜 · 스미냑</span>
              </div>
              <div className="stat-pill">
                <CreditCard size={16} color="#a855f7" style={{ marginBottom: 4 }} />
                <strong className="stat-num">IDR</strong>
                <span className="stat-desc">인도네시아 루피아</span>
              </div>
            </div>
          </div>
        </section>

        <PartnerStrip partners={BALI_PARTNERS} />

        <TravelConnectSection
          title="발리 호텔 포함 패키지 (여행커넥트)"
          description="우붓·남부 투어와 마사지가 포함된 발리 6일 패키지입니다. 일정과 포함 사항은 상품 화면에서 확인하세요."
          groups={[
            { id: 'tc-bali', label: '발리 · 우붓 · 누사두아', ids: ['bali-pkg-moven'] },
          ]}
        />

        <section className="information-category-section" id="bali-quick-facts" aria-labelledby="bali-quick-facts-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">출발 전 확인</span>
                <h2 id="bali-quick-facts-heading">발리 여행 준비정보</h2>
              </div>
              <p>비자·환전·유심까지 출국 전에 확인할 내용을 모았습니다. 최종 확인 2026년 9월 23일.</p>
            </div>

            <div className="information-category-grid">
              {BALI_QUICK_FACTS.map((fact) => {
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

        <section className="information-category-section" id="ubud" aria-labelledby="ubud-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">UBUD</span>
                <h2 id="ubud-heading">우붓 인기 볼거리</h2>
              </div>
              <p>라이스테라스와 숲, 전통 왕궁까지 우붓 지역의 대표 볼거리입니다.</p>
            </div>

            <div className="information-category-grid">
              {UBUD_ATTRACTIONS.map((item) => (
                <a
                  className="information-category-card"
                  href={mapsUrl(item.map)}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.title}
                >
                  <span className="information-category-icon"><MapPin size={22} /></span>
                  <span className="information-category-keywords">우붓</span>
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

        <section className="information-category-section" id="uluwatu" aria-labelledby="uluwatu-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">ULUWATU · JIMBARAN</span>
                <h2 id="uluwatu-heading">울루와뚜·짐바란 인기 볼거리</h2>
              </div>
              <p>절벽 사원과 선셋, 해산물 디너로 유명한 발리 남부 지역입니다.</p>
            </div>

            <div className="information-category-grid">
              {ULUWATU_ATTRACTIONS.map((item) => (
                <a
                  className="information-category-card"
                  href={mapsUrl(item.map)}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.title}
                >
                  <span className="information-category-icon"><MapPin size={22} /></span>
                  <span className="information-category-keywords">울루와뚜</span>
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

        <section className="information-category-section" id="seminyak" aria-labelledby="seminyak-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">SEMINYAK · KUTA</span>
                <h2 id="seminyak-heading">스미냑·쿠타 인기 볼거리</h2>
              </div>
              <p>해변과 서핑, 비치클럽으로 잘 알려진 번화한 해변 지역입니다.</p>
            </div>

            <div className="information-category-grid">
              {SEMINYAK_ATTRACTIONS.map((item) => (
                <a
                  className="information-category-card"
                  href={mapsUrl(item.map)}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.title}
                >
                  <span className="information-category-icon"><MapPin size={22} /></span>
                  <span className="information-category-keywords">스미냑·쿠타</span>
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

        <TravelTipsSection
          id="bali-travel-tips"
          eyebrow="발리 가기 전 준비"
          title="유심과 여행자보험, 출발 전 준비 꿀팁"
          description="현지에서 쓸 데이터와 로밍, 여행자보험까지 출국 전에 확인할 내용입니다."
          slugs={BALI_PREP_TIPS}
        />

        <FaqSection
          id="bali-travel-faq"
          eyebrow="발리 여행 정보"
          title="발리 여행 자주 묻는 질문"
          description="도착비자와 환전, 항공권 검색 전에 확인할 내용을 모았습니다. 최종 확인 2026년 9월 23일."
          items={BALI_FAQS}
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
