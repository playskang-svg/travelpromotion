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
import { VIETNAM_FAQS } from '../data/seo';
import { RELATED_SITES } from '../data/sites';

// Da Nang Ba Na Hills 골든브릿지. 원본: https://unsplash.com/photos/a-bridge-over-a-river-WRvasYD88eM (Simon Van Rompaey)
const HERO_IMAGE = '/assets/vietnam-danang.webp';

const VIETNAM_PARTNERS = [
  { name: '트립닷컴 항공권', href: '#search-widget' },
  { name: '다낭 여행 가이드', href: '#danang' },
  { name: '하노이 여행 가이드', href: '#hanoi' },
];

// 다낭·하노이와 직접 이어지는 준비 글만 고른다.
const VIETNAM_PREP_TIPS = [
  'overseas-esim-guide',
  'overseas-roaming-how-to',
  'shinhan-exchange-rate-discount',
  'travel-insurance-flight-delay',
];

// 구글맵 검색 링크. 특정 상품(호텔·투어) 딥링크는 세시간전 스튜디오에서 실제 발급한
// 링크가 생기기 전까지 걸지 않는다 — 대신 위치 확인이 실제로 되는 곳으로 연결한다.
const mapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const VIETNAM_QUICK_FACTS = [
  {
    icon: BadgeCheck,
    keywords: '무비자 · 전자사증',
    title: '무비자 45일, 전자사증은 최대 90일',
    description:
      '주베트남 대한민국대사관 공지에 따라 2023년 8월 15일부터 한국 여권 소지자의 무비자 체류기간이 45일로 확대되었습니다(여권 잔여 유효기간 6개월 이상 필요). 무비자 입국 후에는 연장이 안 되며, 더 길게 머물 계획이면 전자사증(최대 90일 복수)을 출국 전에 미리 받아야 합니다.',
    href: 'https://overseas.mofa.go.kr/vn-ko/brd/m_2203/view.do?seq=1345773&page=1',
    linkLabel: '대사관 공지 원문 보기',
    external: true,
  },
  {
    icon: CreditCard,
    keywords: '환전 · 통화',
    title: '화폐 단위는 동(VND)',
    description:
      '환율은 실시간으로 변동해 정확한 금액은 환전 시점에 확인해야 합니다. 동 금액에서 0을 하나 빼고 반으로 나누면 원화 환산치에 대략 가깝습니다. 다낭·하노이 시내 환전소가 공항보다 유리한 경우가 많습니다.',
    href: 'https://wise.com/us/currency-converter/vnd-to-krw-rate',
    linkLabel: '실시간 환율 계산기',
    external: true,
  },
  {
    icon: Smartphone,
    keywords: '유심 · 이심',
    title: '현지 유심 또는 이심(eSIM)',
    description:
      '공항·시내 대리점에서 현지 유심을 구매하거나, 출국 전 이심을 미리 설치해 도착 즉시 데이터를 쓸 수 있습니다. 기종별 지원 여부와 설치 순서는 이심 가이드에서 확인하세요.',
    href: `${RELATED_SITES.travelCouponTips}/overseas-esim-guide`,
    linkLabel: '이심 설치 가이드 보기',
    external: true,
  },
  {
    icon: Plane,
    keywords: '항공 · 직항',
    title: '다낭은 지방공항 직항 노선도 있음',
    description:
      '다낭은 인천 외에 부산(김해)·대구에서도 직항이 있습니다. 하노이는 인천발 직항으로 검색할 수 있습니다. 원하는 출발지·날짜로 바로 검색해보세요.',
    href: '#search-widget',
    linkLabel: '항공권 검색으로 이동',
    external: false,
  },
];

const DANANG_ATTRACTIONS = [
  {
    title: '바나힐 · 골든브릿지',
    description: '케이블카로 오르는 산 정상 테마파크. 거대한 손 조형물이 떠받치는 골든브릿지(Cầu Vàng)로 유명합니다.',
    map: 'Ba Na Hills Golden Bridge Da Nang Vietnam',
  },
  {
    title: '오행산(마블마운틴)',
    description: '다낭 시내 근교의 대리석 산으로, 동굴 사원과 전망대를 오르며 다낭 해안선을 내려다볼 수 있습니다.',
    map: 'Marble Mountains Da Nang Vietnam',
  },
  {
    title: '미케비치',
    description: '다낭 시내에서 가까운 대표 해변으로, 숙소 밀집 지역과 도보로 이어져 접근이 편합니다.',
    map: 'My Khe Beach Da Nang Vietnam',
  },
  {
    title: '용다리(드래곤브릿지)',
    description: '한강(Sông Hàn)을 가로지르는 다낭 대표 랜드마크 다리로, 주말 밤 불쇼 이벤트가 진행되기도 합니다.',
    map: 'Dragon Bridge Da Nang Vietnam',
  },
];

const HANOI_ATTRACTIONS = [
  {
    title: '호안끼엠 호수 · 구시가지',
    description: '하노이 중심부의 호수와 그 주변 "36거리"로 불리는 옛 시가지 골목을 걸어서 둘러볼 수 있습니다.',
    map: 'Hoan Kiem Lake Old Quarter Hanoi Vietnam',
  },
  {
    title: '문묘(반미엣, Văn Miếu)',
    description: '베트남 최초의 국립대학이자 공자를 모신 사당으로, 하노이의 대표적인 역사 유적입니다.',
    map: 'Temple of Literature Hanoi Vietnam',
  },
  {
    title: '하노이 오페라하우스 일대',
    description: '프랑스 식민지 시기 건축이 남아 있는 지역으로, 구시가지와 함께 도보 여행 코스로 자주 묶입니다.',
    map: 'Hanoi Opera House Vietnam',
  },
  {
    title: '하롱베이 데이투어 거점',
    description: '하노이는 유네스코 세계자연유산 하롱베이로 떠나는 당일·1박 투어의 출발 거점으로 많이 이용됩니다.',
    map: 'Ha Long Bay Vietnam',
  },
];

export const VietnamPage: React.FC = () => {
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
    setModalState({ isOpen: true, dealTitle: '다낭·하노이 특가 얼리버드 알림' });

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
          <span aria-current="page">베트남</span>
        </div>
      </nav>

      <main>
        <section className="hero-section" id="hero">
          <div className="hero-bg-wrapper">
            <img src={HERO_IMAGE} alt="다낭 바나힐 골든브릿지" className="hero-bg-img" />
            <div className="hero-gradient-overlay"></div>
          </div>

          <div className="container hero-content">
            <span className="hero-eyebrow"><Globe2 size={14} /> VIETNAM TRAVEL GUIDE</span>
            <h1 className="hero-title">
              다낭·하노이 여행 가이드,<br />
              <span className="text-gradient">항공권 검색과 준비정보</span>를 한곳에서
            </h1>
            <p className="hero-subtitle">
              바나힐·미케비치의 다낭과 구시가지·하롱베이 거점의 하노이, 인기 볼거리와 무비자 체류·환전·유심
              준비정보를 확인하고 원하는 일정의 항공권을 바로 검색하세요.
            </p>

            <SearchWidget />

            <div className="stats-ribbon">
              <div className="stat-pill">
                <BadgeCheck size={16} color="#34d399" style={{ marginBottom: 4 }} />
                <strong className="stat-num">45일</strong>
                <span className="stat-desc">한국 여권 무비자 체류</span>
              </div>
              <div className="stat-pill">
                <Plane size={16} color="#38bdf8" style={{ marginBottom: 4 }} />
                <strong className="stat-num">DAD · HAN</strong>
                <span className="stat-desc">다낭·하노이 공항코드</span>
              </div>
              <div className="stat-pill">
                <MapPin size={16} color="#fbbf24" style={{ marginBottom: 4 }} />
                <strong className="stat-num">2곳</strong>
                <span className="stat-desc">다낭 · 하노이 가이드</span>
              </div>
              <div className="stat-pill">
                <CreditCard size={16} color="#a855f7" style={{ marginBottom: 4 }} />
                <strong className="stat-num">VND</strong>
                <span className="stat-desc">베트남 동 환전 안내</span>
              </div>
            </div>
          </div>
        </section>

        <PartnerStrip partners={VIETNAM_PARTNERS} />

        <TravelConnectSection
          title="다낭·하노이 호텔 포함 패키지 (여행커넥트)"
          description="5성 호텔 포함 다낭·호이안 패키지와 하노이·하롱베이 패키지를 도시별로 골랐습니다. 포함 사항과 쇼핑·옵션 여부는 상품 화면에서 꼭 확인하세요."
          groups={[
            { id: 'tc-danang', label: '다낭 · 호이안', ids: ['danang-pkg-5star', 'danang-pkg-hoian'] },
            { id: 'tc-hanoi', label: '하노이 · 하롱베이', ids: ['hanoi-pkg-halong'] },
          ]}
        />

        <section className="information-category-section" id="vietnam-quick-facts" aria-labelledby="vietnam-quick-facts-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">출발 전 확인</span>
                <h2 id="vietnam-quick-facts-heading">다낭·하노이 여행 준비정보</h2>
              </div>
              <p>비자·환전·유심까지 출국 전에 확인할 내용을 모았습니다. 최종 확인 2026년 9월 23일.</p>
            </div>

            <div className="information-category-grid">
              {VIETNAM_QUICK_FACTS.map((fact) => {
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

        <section className="information-category-section" id="danang" aria-labelledby="danang-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">DA NANG</span>
                <h2 id="danang-heading">다낭 인기 볼거리</h2>
              </div>
              <p>바나힐부터 미케비치까지, 다낭 여행에서 많이 찾는 장소를 모았습니다.</p>
            </div>

            <div className="information-category-grid">
              {DANANG_ATTRACTIONS.map((item) => (
                <a
                  className="information-category-card"
                  href={mapsUrl(item.map)}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.title}
                >
                  <span className="information-category-icon"><MapPin size={22} /></span>
                  <span className="information-category-keywords">다낭</span>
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

        <section className="information-category-section" id="hanoi" aria-labelledby="hanoi-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">HANOI</span>
                <h2 id="hanoi-heading">하노이 인기 볼거리</h2>
              </div>
              <p>구시가지부터 하롱베이 투어 거점까지, 하노이 여행에서 많이 찾는 장소를 모았습니다.</p>
            </div>

            <div className="information-category-grid">
              {HANOI_ATTRACTIONS.map((item) => (
                <a
                  className="information-category-card"
                  href={mapsUrl(item.map)}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.title}
                >
                  <span className="information-category-icon"><MapPin size={22} /></span>
                  <span className="information-category-keywords">하노이</span>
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
          id="vietnam-travel-tips"
          eyebrow="베트남 가기 전 준비"
          title="환전과 유심, 출발 전 준비 꿀팁"
          description="베트남 동 환전과 트래블카드, 현지에서 쓸 데이터, 항공편 지연 대비까지 출국 전에 확인할 내용입니다."
          slugs={VIETNAM_PREP_TIPS}
        />

        <FaqSection
          id="vietnam-travel-faq"
          eyebrow="베트남 여행 정보"
          title="다낭·하노이 여행 자주 묻는 질문"
          description="무비자 체류기간과 환전, 항공권 검색 전에 확인할 내용을 모았습니다. 최종 확인 2026년 9월 23일."
          items={VIETNAM_FAQS}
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
