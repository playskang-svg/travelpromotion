import React from 'react';
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  FolderTree,
  Globe2,
  MapPin,
  Plane,
  TicketPercent,
} from 'lucide-react';
import {
  SORTED_TRAVEL_DIRECTORIES,
  getDirectoryDealCount,
  getDirectoryLinkedDealCount,
} from '../data/directories';
import { RELATED_SITES } from '../data/sites';

const formatUpdatedAt = (date: string) => {
  const parsed = new Date(`${date}T00:00:00+09:00`);
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(parsed);
};

export const DirectoryHubPage: React.FC = () => {
  const countryCount = SORTED_TRAVEL_DIRECTORIES.filter((item) => item.level === 'country').length;
  const cityCount = SORTED_TRAVEL_DIRECTORIES.filter((item) => item.level === 'city').length;

  return (
    <div className="directory-page">
      <div className="ambient-layer" aria-hidden="true">
        <div className="ambient-glow glow-top-left" />
        <div className="ambient-glow glow-center-right" />
      </div>

      <header className="navbar directory-navbar">
        <div className="container nav-inner">
          <a href="/" className="brand-logo" aria-label="TravelPromotion 홈">
            <Plane className="logo-compass-icon" size={24} />
            <span className="logo-title">
              Travel<span className="highlight">Promotion</span>
            </span>
          </a>
          <a
            href={RELATED_SITES.travelCoupon}
            className="directory-coupon-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <TicketPercent size={17} />
            <span>여행 할인쿠폰</span>
          </a>
        </div>
      </header>

      <main>
        <section className="directory-hero">
          <div className="container directory-hero-grid">
            <div className="directory-hero-copy">
              <span className="directory-eyebrow"><Globe2 size={16} /> TRAVEL DIRECTORY</span>
              <h1>나라와 도시별로 찾는<br /><span className="text-gradient">여행 특가 디렉터리</span></h1>
              <p>
                새로 등록된 국가와 도시 여행 페이지를 한곳에 모았습니다.
                원하는 지역을 고르면 숙소·입장권과 항공권 검색을 이어서 볼 수 있습니다.
              </p>
            </div>

            <aside className="directory-summary" aria-label="등록된 여행 디렉터리 현황">
              <div>
                <strong>{SORTED_TRAVEL_DIRECTORIES.length}</strong>
                <span>전체 디렉터리</span>
              </div>
              <div>
                <strong>{countryCount}</strong>
                <span>국가</span>
              </div>
              <div>
                <strong>{cityCount}</strong>
                <span>도시</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="directory-list-section" aria-labelledby="latest-directory-heading">
          <div className="container">
            <div className="directory-section-heading">
              <div>
                <span className="directory-section-kicker">최근 업데이트 순</span>
                <h2 id="latest-directory-heading">최신 여행 카테고리</h2>
              </div>
              <p>새 국가와 도시 페이지가 등록되면 이 목록에 자동으로 추가됩니다.</p>
            </div>

            <div className="directory-list">
              {SORTED_TRAVEL_DIRECTORIES.map((directory, index) => {
                const dealCount = getDirectoryDealCount(directory);
                const linkedDealCount = getDirectoryLinkedDealCount(directory);

                return (
                  <article className="directory-card" key={directory.id}>
                    <a className="directory-card-image" href={directory.path} aria-label={`${directory.title} 자세히 보기`}>
                      <img src={directory.image} alt={`${directory.name} 여행 풍경`} />
                      <span className="directory-card-rank">NEW {String(index + 1).padStart(2, '0')}</span>
                      <span className={`directory-level-badge directory-level-${directory.level}`}>
                        {directory.level === 'country' ? '국가' : '도시'}
                      </span>
                    </a>

                    <div className="directory-card-content">
                      <div className="directory-card-meta">
                        <span><CalendarDays size={15} /> {formatUpdatedAt(directory.updatedAt)} 업데이트</span>
                        <span><FolderTree size={15} /> {directory.path}</span>
                      </div>
                      <span className="directory-card-eyebrow">{directory.eyebrow}</span>
                      <h3>{directory.title}</h3>
                      <p>{directory.summary}</p>

                      <div className="directory-destinations" aria-label={`${directory.name} 등록 여행지`}>
                        {directory.destinations.map((destination) => (
                          <span key={destination}><MapPin size={13} /> {destination}</span>
                        ))}
                      </div>

                      <div className="directory-card-footer">
                        <div className="directory-card-counts">
                          <span>등록 상품 <strong>{dealCount}개</strong></span>
                          <span>제휴 연결 <strong>{linkedDealCount}개</strong></span>
                        </div>
                        <a className="directory-detail-link" href={directory.path}>
                          자세히 보기 <ArrowRight size={18} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="directory-guide">
              <div className="directory-guide-icon"><FolderTree size={24} /></div>
              <div>
                <strong>국가 아래에 도시가 이어지는 구조입니다</strong>
                <p>예: 일본 <ChevronRight size={14} /> 후쿠오카는 <code>/japan/fukuoka/</code>로 연결됩니다.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="directory-footer">
        <div className="container">
          <a href="/" className="brand-logo">
            <Plane className="logo-compass-icon" size={19} />
            <span className="logo-title">Travel<span className="highlight">Promotion</span></span>
          </a>
          <p>국가와 도시별 여행 정보, 특가 상품, 항공권 검색을 연결합니다.</p>
          <span>© 2026 Travel Promotion. All Rights Reserved.</span>
        </div>
      </footer>
    </div>
  );
};
