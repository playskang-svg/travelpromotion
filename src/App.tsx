import React, { useEffect, lazy, Suspense } from 'react';
import { ArrowLeft, MapPinned } from 'lucide-react';
import { DirectoryHubPage } from './pages/DirectoryHubPage';

const JapanPage = lazy(() => import('./pages/JapanPage').then((m) => ({ default: m.JapanPage })));
const VietnamPage = lazy(() => import('./pages/VietnamPage').then((m) => ({ default: m.VietnamPage })));
const BaliPage = lazy(() => import('./pages/BaliPage').then((m) => ({ default: m.BaliPage })));
const HongKongPage = lazy(() => import('./pages/HongKongPage').then((m) => ({ default: m.HongKongPage })));
const TaiwanPage = lazy(() => import('./pages/TaiwanPage').then((m) => ({ default: m.TaiwanPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));

const SITE_ORIGIN = 'https://travel.tipspedia.kr';

const normalizePath = (path: string) => {
  if (path === '/') return path;
  return path.replace(/\/+$/, '');
};

const PAGE_META = {
  '/': {
    title: '여행할인백과 | 국가·도시별 여행 할인 정보',
    description: '항공권 특가, 호텔·패키지, 가이드투어·입장권, 여행 준비정보와 할인쿠폰을 국가·도시별로 확인하세요.',
    canonicalPath: '/',
  },
  '/japan': {
    title: '일본 여행 특가·항공권·숙소 할인 | 여행할인백과',
    description: '도쿄·오사카·후쿠오카 숙소·온천 패키지·가이드투어와 유니버설 스튜디오 재팬 입장권을 살펴보고 트립닷컴 일본 항공권을 검색하세요.',
    canonicalPath: '/japan/',
  },
  '/vietnam': {
    title: '베트남 다낭·하노이 여행 가이드·항공권 검색 | 여행할인백과',
    description: '다낭·하노이 호텔 포함 패키지와 인기 볼거리, 무비자 체류·환전·유심 준비정보를 확인하고 트립닷컴 베트남 항공권을 검색하세요.',
    canonicalPath: '/vietnam/',
  },
  '/bali': {
    title: '발리 여행 가이드·항공권 검색 | 여행할인백과',
    description: '발리 패키지와 우붓·울루와뚜·스미냑 인기 볼거리, 도착비자(VOA) 준비정보를 확인하고 트립닷컴 발리 항공권을 검색하세요.',
    canonicalPath: '/bali/',
  },
  '/hongkong': {
    title: '홍콩·마카오 여행 가이드·입국 준비·항공권 검색 | 여행할인백과',
    description: '홍콩·마카오 호텔 포함 패키지와 인기 볼거리, 무비자 체류·옥토퍼스 카드 준비, 두 도시 이동 방법과 항공권 검색을 한곳에서 확인하세요.',
    canonicalPath: '/hongkong/',
  },
  '/taiwan': {
    title: '대만 타이베이 여행 가이드·입국신고·항공권 검색 | 여행할인백과',
    description: '타이베이 패키지·예류·스펀·지우펀 가이드투어와 무비자 90일·온라인 입국신고서(TWAC)·이지카드 준비정보, 대만 항공권 검색을 한곳에서 확인하세요.',
    canonicalPath: '/taiwan/',
  },
  '/about': {
    title: '정보 운영 원칙 | 여행할인백과',
    description: '여행할인백과의 여행 상품 확인 기준, 변동 가격 안내와 제휴 링크 운영 원칙을 확인하세요.',
    canonicalPath: '/about/',
  },
} as const;

const useRouteMetadata = (path: string) => {
  useEffect(() => {
    const meta = PAGE_META[path as keyof typeof PAGE_META] ?? {
      title: '페이지를 찾을 수 없습니다 | 여행할인백과',
      description: '여행할인백과에서 원하는 국가와 도시의 여행 할인 정보를 찾아보세요.',
      canonicalPath: path,
    };

    document.title = meta.title;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', meta.title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', meta.description);
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute('content', `${SITE_ORIGIN}${meta.canonicalPath}`);
    document.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.setAttribute('content', `${SITE_ORIGIN}/assets/hero-travel.webp`);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute('content', meta.title);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute('content', meta.description);
    document.querySelector<HTMLMetaElement>('meta[name="robots"]')?.setAttribute(
      'content',
      PAGE_META[path as keyof typeof PAGE_META]
        ? 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'
        : 'noindex,follow',
    );

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${SITE_ORIGIN}${meta.canonicalPath}`;
  }, [path]);
};

const NotFoundPage: React.FC = () => (
  <main className="not-found-page">
    <div className="not-found-card">
      <MapPinned size={38} />
      <span>404 · DIRECTORY NOT FOUND</span>
      <h1>아직 등록되지 않은 여행지입니다.</h1>
      <p>국가와 도시별 최신 여행 페이지는 여행할인백과에서 확인할 수 있습니다.</p>
      <a href="/"><ArrowLeft size={17} /> 여행할인백과로 돌아가기</a>
    </div>
  </main>
);

export const App: React.FC = () => {
  const path = normalizePath(window.location.pathname);
  useRouteMetadata(path);

  if (path === '/') return <DirectoryHubPage />;
  return (
    <Suspense fallback={null}>
      {path === '/japan' && <JapanPage />}
      {path === '/vietnam' && <VietnamPage />}
      {path === '/bali' && <BaliPage />}
      {path === '/hongkong' && <HongKongPage />}
      {path === '/taiwan' && <TaiwanPage />}
      {path === '/about' && <AboutPage />}
      {path !== '/japan' &&
        path !== '/vietnam' &&
        path !== '/bali' &&
        path !== '/hongkong' &&
        path !== '/taiwan' &&
        path !== '/about' && <NotFoundPage />}
    </Suspense>
  );
};
