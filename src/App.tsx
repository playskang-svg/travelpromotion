import React, { useEffect } from 'react';
import { ArrowLeft, MapPinned } from 'lucide-react';
import { DirectoryHubPage } from './pages/DirectoryHubPage';
import { JapanPage } from './pages/JapanPage';

const normalizePath = (path: string) => {
  if (path === '/') return path;
  return path.replace(/\/+$/, '');
};

const PAGE_META = {
  '/': {
    title: 'TravelPromotion | 국가·도시별 여행 특가 디렉터리',
    description: '새로 등록된 국가와 도시별 여행 특가, 숙소·입장권, 항공권 검색 페이지를 최신 순으로 확인하세요.',
    canonicalPath: '/',
  },
  '/japan': {
    title: '일본 여행 특가 | TravelPromotion',
    description: '도쿄·오사카·후쿠오카 숙소와 입장권을 살펴보고 트립닷컴 항공권을 바로 검색하는 일본 여행 페이지.',
    canonicalPath: '/japan/',
  },
} as const;

const useRouteMetadata = (path: string) => {
  useEffect(() => {
    const meta = PAGE_META[path as keyof typeof PAGE_META] ?? {
      title: '페이지를 찾을 수 없습니다 | TravelPromotion',
      description: 'TravelPromotion 여행 특가 디렉터리에서 원하는 국가와 도시를 찾아보세요.',
      canonicalPath: path,
    };

    document.title = meta.title;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', meta.title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', meta.description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = new URL(meta.canonicalPath, window.location.origin).href;
  }, [path]);
};

const NotFoundPage: React.FC = () => (
  <main className="not-found-page">
    <div className="not-found-card">
      <MapPinned size={38} />
      <span>404 · DIRECTORY NOT FOUND</span>
      <h1>아직 등록되지 않은 여행지입니다.</h1>
      <p>국가와 도시별 최신 여행 페이지는 전체 디렉터리에서 확인할 수 있습니다.</p>
      <a href="/"><ArrowLeft size={17} /> 전체 디렉터리로 돌아가기</a>
    </div>
  </main>
);

export const App: React.FC = () => {
  const path = normalizePath(window.location.pathname);
  useRouteMetadata(path);

  if (path === '/') return <DirectoryHubPage />;
  if (path === '/japan') return <JapanPage />;
  return <NotFoundPage />;
};
