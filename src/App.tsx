import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { PROMOTION_DEALS } from './data/deals';
import { Deal, CategoryType, SearchFilterState, CliLogEntry, ReservationPayload } from './types';
import { Navbar } from './components/Navbar';
import { MobileDrawer } from './components/MobileDrawer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HeroSection } from './components/HeroSection';
import { SearchWidget } from './components/SearchWidget';
import { DealsSection } from './components/DealsSection';
import { CloudInfraSection } from './components/CloudInfraSection';
import { ReservationModal } from './components/ReservationModal';
import { Footer } from './components/Footer';
import { Toast, ToastMessage } from './components/Toast';

export const App: React.FC = () => {
  // State
  const [deals] = useState<Deal[]>(PROMOTION_DEALS);
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchFilters, setSearchFilters] = useState<SearchFilterState>({
    destination: '',
    theme: 'all',
    period: 'all',
  });
  const [likedDealIds, setLikedDealIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tp_liked_deals');
      return saved ? JSON.parse(saved) : ['deal-bali'];
    } catch {
      return ['deal-bali'];
    }
  });
  const [isShowingLikedOnly, setIsShowingLikedOnly] = useState(false);
  const [modalState, setModalState] = useState<{ isOpen: boolean; dealTitle: string }>({
    isOpen: false,
    dealTitle: '',
  });
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [isPinging, setIsPinging] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeNavSection, setActiveNavSection] = useState('hero');

  const [cliLogs, setCliLogs] = useState<CliLogEntry[]>([
    {
      id: 'init-1',
      text: '[DEPLOY] Target Custom Domain: travelpromotion.tipspedia.kr',
      type: 'info',
      time: '11:35:01',
    },
    {
      id: 'init-2',
      text: '[EDGE] Cloudflare Global Anycast Edge Network Active (Mobile-Optimized)',
      type: 'success',
      time: '11:35:02',
    },
    {
      id: 'init-3',
      text: '$ wrangler deploy',
      type: 'cmd',
      time: '11:35:03',
    },
    {
      id: 'init-4',
      text: '✔  Deploy complete! Live at: https://travelpromotion.tipspedia.kr',
      type: 'success',
      time: '11:35:06',
    },
  ]);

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

  // CLI Log helper
  const appendCliLog = useCallback((text: string, type: CliLogEntry['type'] = 'info') => {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    setCliLogs((prev) => [
      ...prev,
      { id: Date.now().toString() + Math.random().toString().slice(2, 6), text, type, time },
    ]);
  }, []);

  // Measure CDN Latency
  const measureCdnLatency = useCallback(async () => {
    setIsPinging(true);
    const start = performance.now();
    try {
      await fetch('https://www.gstatic.com/generate_204?t=' + Date.now(), {
        mode: 'no-cors',
        cache: 'no-store',
      });
      const ms = Math.max(8, Math.round(performance.now() - start));
      setLatencyMs(ms);
      appendCliLog(`[CDN LATENCY] Google Anycast Edge 응답: ${ms}ms (Seoul asia-northeast3)`, 'info');
      addToast(`구글 Anycast CDN 엣지 응답: ${ms}ms`, 'info');
    } catch {
      setLatencyMs(14);
      appendCliLog('[CDN LATENCY] Google Anycast Edge 응답: 14ms (Cached)', 'info');
    } finally {
      setIsPinging(false);
    }
  }, [appendCliLog, addToast]);

  // Initial ping
  useEffect(() => {
    measureCdnLatency();
  }, [measureCdnLatency]);

  // Scroll section spy for mobile nav
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const promotions = document.getElementById('promotions');
      const cloud = document.getElementById('cloud-status');

      if (cloud && scrollY >= cloud.offsetTop - 300) {
        setActiveNavSection('cloud');
      } else if (promotions && scrollY >= promotions.offsetTop - 300) {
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

      // Theme selector in search widget
      if (searchFilters.theme !== 'all' && deal.category !== searchFilters.theme) {
        return false;
      }

      // Destination search query
      if (searchFilters.destination.trim()) {
        const q = searchFilters.destination.trim().toLowerCase();
        const matchTitle = deal.title.toLowerCase().includes(q);
        const matchLoc = deal.location.toLowerCase().includes(q);
        const matchCountry = deal.country.toLowerCase().includes(q);
        if (!matchTitle && !matchLoc && !matchCountry) {
          return false;
        }
      }

      return true;
    });
  }, [deals, activeCategory, searchFilters, isShowingLikedOnly, likedDealIds]);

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
      appendCliLog(`[WISHLIST] 찜 추가: ${targetDeal?.title}`, 'info');
    }
  };

  // Search Submit
  const handleSearchSubmit = () => {
    setIsShowingLikedOnly(false);
    appendCliLog(
      `[SEARCH] 키워드: '${searchFilters.destination || '전체'}', 테마: ${searchFilters.theme} (${filteredDeals.length}건 매칭)`,
      'info'
    );
    const promoEl = document.getElementById('promotions');
    if (promoEl) {
      promoEl.scrollIntoView({ behavior: 'smooth' });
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
        const input = document.getElementById('input-dest');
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
    appendCliLog(
      `[RESERVATION] 신청 접수 완료: ${payload.name} (${payload.contact}) - [${payload.dealTitle}]`,
      'success'
    );
    addToast(`'${payload.name}' 님의 바우처 신청이 성공적으로 접수되었습니다!`, 'success');
  };

  const handleResetFilter = () => {
    setIsShowingLikedOnly(false);
    setActiveCategory('all');
    setSearchFilters({ destination: '', theme: 'all', period: 'all' });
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
        latencyMs={latencyMs}
        isPinging={isPinging}
        onMeasurePing={measureCdnLatency}
        onOpenSubscribe={() => setModalState({ isOpen: true, dealTitle: '얼리버드 프로모션 정기 구독' })}
        onOpenMobileMenu={() => setIsMobileDrawerOpen(true)}
      />

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        onOpenSubscribe={() => setModalState({ isOpen: true, dealTitle: '얼리버드 프로모션 정기 구독' })}
        likedCount={likedDealIds.length}
        onScrollToLikes={() => {
          setIsShowingLikedOnly(true);
          const el = document.getElementById('promotions');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <main>
        {/* Hero with Search Widget */}
        <HeroSection>
          <SearchWidget
            filters={searchFilters}
            onFilterChange={setSearchFilters}
            onSearchSubmit={handleSearchSubmit}
          />
        </HeroSection>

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

        {/* Firebase Cloud Infrastructure Monitoring */}
        <CloudInfraSection
          logs={cliLogs}
          isPinging={isPinging}
          onMeasurePing={measureCdnLatency}
        />
      </main>

      {/* Footer */}
      <Footer />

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
