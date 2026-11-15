import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { ChevronRight, Globe2 } from 'lucide-react';
import { PROMOTION_DEALS } from '../data/deals';
import { Deal, CategoryType, ReservationPayload } from '../types';
import { Navbar } from '../components/Navbar';
import { MobileDrawer } from '../components/MobileDrawer';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { HeroSection } from '../components/HeroSection';
import { SearchWidget } from '../components/SearchWidget';
import { PartnerStrip } from '../components/PartnerStrip';
import { FeaturedPicks } from '../components/FeaturedPicks';
import { DealsSection } from '../components/DealsSection';
import { ReservationModal } from '../components/ReservationModal';
import { Footer } from '../components/Footer';
import { Toast, ToastMessage } from '../components/Toast';
import { FaqSection } from '../components/FaqSection';
import { TravelTipsSection } from '../components/TravelTipsSection';
import { TravelConnectSection } from '../components/TravelConnectSection';
import { JAPAN_FAQS } from '../data/seo';

// 일본 여행 준비와 직접 이어지는 글만 고른다. 유럽 트래블카드처럼 다른 지역 글은 뺀다.
const JAPAN_PREP_TIPS = [
  'hana-travelog-card-guide',
  'overseas-esim-guide',
  'overseas-roaming-how-to',
  'incheon-airport-lounge-free-card',
  'travel-insurance-flight-delay',
  'shinhan-exchange-rate-discount',
];

// 매거진형 추천 그리드(1개 큰 카드 + 3개 작은 카드)에 쓸 상품 — 도시 1곳씩 + 입장권 1개로 구성한다.
const FEATURED_LARGE_ID = 'park-front-hotel-usj';
const FEATURED_SMALL_IDS = ['hotel-gracery-shinjuku', 'the-blossom-hakata-premier', 'usj-one-day-studio-pass'];

const VALID_CATEGORY_PARAMS: CategoryType[] = ['tokyo', 'osaka', 'fukuoka', 'ticket'];

export const JapanPage: React.FC = () => {
  // State
  const [deals] = useState<Deal[]>(PROMOTION_DEALS);
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [likedDealIds, setLikedDealIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tp_liked_deals');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isShowingLikedOnly, setIsShowingLikedOnly] = useState(false);
  const [modalState, setModalState] = useState<{ isOpen: boolean; dealTitle: string }>({
    isOpen: false,
    dealTitle: '',
  });
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeNavSection, setActiveNavSection] = useState('hero');

  // 메가 메뉴·드로어에서 ?cat=tokyo 같은 링크로 들어오면 해당 카테고리 탭을 바로 연다.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    if (cat && (VALID_CATEGORY_PARAMS as string[]).includes(cat)) {
      setActiveCategory(cat as CategoryType);
    }
  }, []);

  const featuredLarge = useMemo(
    () => deals.find((deal) => deal.id === FEATURED_LARGE_ID),
    [deals],
  );
  const featuredSmall = useMemo(
    () => FEATURED_SMALL_IDS.map((id) => deals.find((deal) => deal.id === id)).filter(
      (deal): deal is Deal => deal != null,
    ),
    [deals],
  );

  // Persist likes
  useEffect(() => {
    try {
      localStorage.setItem('tp_liked_deals', JSON.stringify(likedDealIds));
    } catch (e) {
      // ignore
    }
  }, [likedDealIds]);

  // Add Toast helper
  const addToast = useCallback((text: string, type: ToastMessage['type'] = 'info') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  // Scroll section spy for mobile nav
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const promotions = document.getElementById('promotions');

      if (promotions && scrollY >= promotions.offsetTop - 300) {
        setActiveNavSection('promotions');
      } else {
        setActiveNavSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter deals
  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      // If in Liked Only mode
      if (isShowingLikedOnly) {
        return likedDealIds.includes(deal.id);
      }

      // Category tab
      if (activeCategory !== 'all' && deal.category !== activeCategory) {
        return false;
      }

      return true;
    });
  }, [deals, activeCategory, isShowingLikedOnly, likedDealIds]);

  // Toggle Like
  const handleToggleLike = (dealId: string) => {
    const isAlreadyLiked = likedDealIds.includes(dealId);
    const targetDeal = deals.find((d) => d.id === dealId);
    if (isAlreadyLiked) {
      setLikedDealIds((prev) => prev.filter((id) => id !== dealId));
      addToast(`찜 목록에서 삭제되었습니다.`, 'heart');
    } else {
      setLikedDealIds((prev) => [...prev, dealId]);
      addToast(`'${targetDeal?.title.slice(0, 16)}...' 찜 목록에 추가되었습니다!`, 'heart');
    }
  };

  // Navigation for mobile bottom nav
  const handleMobileNavigate = (targetId: string) => {
    setIsShowingLikedOnly(false);
    if (targetId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetId === 'search') {
      const searchWidget = document.getElementById('search-widget');
      if (searchWidget) {
        searchWidget.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = document.getElementById('flight-origin');
        input?.focus();
      }
    } else {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Reservation Submit
  const handleReservationSubmit = (payload: ReservationPayload) => {
    addToast(`'${payload.name}' 님의 바우처 신청이 성공적으로 접수되었습니다!`, 'success');
  };

  const handleResetFilter = () => {
    setIsShowingLikedOnly(false);
    setActiveCategory('all');
  };

  return (
    <>
      {/* Ambient background glows */}
      <div className="ambient-layer" aria-hidden="true">
        <div className="ambient-glow glow-top-left"></div>
        <div className="ambient-glow glow-center-right"></div>
      </div>

      {/* Top Navbar */}
      <Navbar
        dealCount={deals.length}
        onOpenSubscribe={() => setModalState({ isOpen: true, dealTitle: '얼리버드 프로모션 정기 구독' })}
        onOpenMobileMenu={() => setIsMobileDrawerOpen(true)}
      />

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        onOpenSubscribe={() => setModalState({ isOpen: true, dealTitle: '얼리버드 프로모션 정기 구독' })}
        likedCount={likedDealIds.length}
        dealCount={deals.length}
        onScrollToLikes={() => {
          setIsShowingLikedOnly(true);
          const el = document.getElementById('promotions');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <nav className="directory-breadcrumb" aria-label="여행할인백과 현재 위치">
        <div className="container">
          <a href="/"><Globe2 size={15} /> 여행할인백과</a>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">일본</span>
        </div>
      </nav>

      <main>
        {/* Hero with Search Widget */}
        <HeroSection deals={deals}>
          <SearchWidget />
        </HeroSection>

        <PartnerStrip />

        <TravelConnectSection
          title="일본 호텔·패키지·가이드투어 (여행커넥트)"
          description="도쿄·오사카·후쿠오카 온천 호텔 포함 패키지와 한국어 가이드 버스투어를 도시별로 골랐습니다. 항공권은 위 검색창에서 따로 확인하세요."
          groups={[
            { id: 'tc-tokyo', label: '도쿄 · 하코네 · 후지산', ids: ['tokyo-pkg-autumn', 'tokyo-guide-fuji'] },
            { id: 'tc-osaka', label: '오사카 · 교토 · 고베', ids: ['osaka-pkg-onsen3', 'osaka-guide-kyoto'] },
            { id: 'tc-fukuoka', label: '후쿠오카 · 유후인 · 벳푸 온천', ids: ['fukuoka-pkg-ryokan', 'fukuoka-guide-yufuin'] },
          ]}
        />

        {/* Magazine-style featured picks */}
        {featuredLarge && featuredSmall.length > 0 && (
          <FeaturedPicks large={featuredLarge} small={featuredSmall} />
        )}

        {/* Deals Section */}
        <DealsSection
          deals={filteredDeals}
          activeCategory={activeCategory}
          onCategoryChange={(cat) => {
            setIsShowingLikedOnly(false);
            setActiveCategory(cat);
          }}
          likedDealIds={likedDealIds}
          onToggleLike={handleToggleLike}
          onReserve={(deal) => setModalState({ isOpen: true, dealTitle: deal.title })}
          isShowingLikedOnly={isShowingLikedOnly}
          onResetFilter={handleResetFilter}
        />

        <TravelTipsSection
          id="japan-travel-tips"
          eyebrow="일본 가기 전 준비"
          title="숙소를 골랐다면, 출발 전 준비 꿀팁"
          description="엔화 환전과 트래블카드, 일본에서 쓸 데이터, 인천공항 라운지, 항공편 지연 대비까지 출국 전에 확인할 내용입니다."
          slugs={JAPAN_PREP_TIPS}
        />

        <FaqSection
          id="japan-travel-faq"
          eyebrow="일본 여행 정보"
          title="일본 여행 특가 자주 묻는 질문"
          description="항공권 검색과 숙소·입장권 예약 전에 확인할 내용을 모았습니다. 최종 확인 2026년 9월 15일."
          items={JAPAN_FAQS}
        />
      </main>

      {/* Footer */}
      <Footer deals={deals} />

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        likedCount={likedDealIds.length}
        activeSection={activeNavSection}
        onNavigate={handleMobileNavigate}
        onFilterLiked={() => {
          setIsShowingLikedOnly(!isShowingLikedOnly);
          const el = document.getElementById('promotions');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        isShowingLikedOnly={isShowingLikedOnly}
      />

      {/* Reservation & Subscribe Modal / Bottom Sheet */}
      <ReservationModal
        isOpen={modalState.isOpen}
        dealTitle={modalState.dealTitle}
        onClose={() => setModalState({ isOpen: false, dealTitle: '' })}
        onSubmit={handleReservationSubmit}
      />

      {/* Toast notifications */}
      <Toast toasts={toasts} />
    </>
  );
};
