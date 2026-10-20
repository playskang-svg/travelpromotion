import React from 'react';
import {
  ArrowRight,
  BedDouble,
  BookOpen,
  CalendarDays,
  ChevronDown,
  FolderTree,
  Globe2,
  MapPin,
  Plane,
  TicketPercent,
  Tickets,
} from 'lucide-react';
import {
  SORTED_TRAVEL_DIRECTORIES,
  getDirectoryDealCount,
  getDirectoryLinkedDealCount,
} from '../data/directories';
import { RELATED_SITES } from '../data/sites';
import { NAV_GROUPS } from '../data/navGroups';
import { ROOT_FAQS } from '../data/seo';
import { FaqSection } from '../components/FaqSection';
import { TravelTipsSection } from '../components/TravelTipsSection';
import { PartnerStrip } from '../components/PartnerStrip';

const formatUpdatedAt = (date: string) => {
  const parsed = new Date(`${date}T00:00:00+09:00`);
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(parsed);
};

const INFORMATION_CATEGORIES = [
  {
    title: '항공권 할인코드',
    description: '특가 항공권, 저렴한 예약 시점과 노선별 검색 정보를 모읍니다.',
    keywords: '항공권 특가 · 가격 비교',
    href: '/japan/#search-widget',
    icon: Plane,
  },
  {
    title: '숙소 할인코드',
    description: '호텔 특가, 숙박 쿠폰과 여행지별 위치 좋은 숙소를 정리합니다.',
    keywords: '호텔 특가 · 숙박 쿠폰',
    href: '/japan/#promotions',
    icon: BedDouble,
  },
  {
    title: '투어·입장권 할인코드',
    description: '현지 투어, 테마파크 입장권과 교통패스를 지역별로 모읍니다.',
    keywords: '현지 투어 · 입장권 · 패스',
    href: '/japan/#promotions',
    icon: Tickets,
  },
  {
    title: '여행 준비정보',
    description: '환전·트래블카드, 공항 라운지, 로밍·eSIM, 여행자보험까지 출발 전 준비를 묶어 안내합니다.',
    keywords: '환전 · 라운지 · 유심 · 보험',
    href: '#travel-tips',
    icon: BookOpen,
  },
] as const;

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
        <div className="container nav-inner directory-nav-inner">
          <a href="/" className="brand-logo" aria-label="여행할인백과 홈">
            <Plane className="logo-compass-icon" size={24} />
            <span className="logo-title brand-korean">
              여행<span className="highlight">할인백과</span>
            </span>
          </a>

          <nav className="directory-main-nav" aria-label="여행할인백과 주요 메뉴">
            {/* 가로 스크롤 바(overflow-x) 안에서는 드롭다운이 잘려 보이지 않아, 데스크톱엔 드롭다운을 · 모바일 스크롤 바엔 단일 링크를 보인다 */}
            {NAV_GROUPS.map((group) => (
              <details className="nav-item-group nav-item-group-desktop" key={group.key}>
                <summary className="nav-item-trigger">
                  {group.label} <ChevronDown size={14} />
                </summary>
                <div className="nav-dropdown">
                  {group.items.map((item) => (
                    <a
                      href={item.href}
                      className={`nav-dropdown-item${item.label.endsWith('전체 보기') ? ' nav-dropdown-all' : ''}`}
                      key={item.href}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </details>
            ))}
            {NAV_GROUPS.map((group) => (
              <a href={group.items[0].href} className="nav-item-group-mobile" key={group.key}>{group.label}</a>
            ))}
            <a href="/japan/#search-widget">항공권 할인</a>
            <a href="#travel-tips">여행 준비정보</a>
            <a href="#latest-directory-heading">여행지 전체</a>
          </nav>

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
          <img
            src="/assets/hero-travel.webp"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            width={640}
            height={426}
            className="directory-hero-bg"
          />
          <div className="container directory-hero-grid">
            <div className="directory-hero-copy">
              <span className="directory-eyebrow"><Globe2 size={16} /> 여행 할인 정보 모음</span>
              <h1>나라와 도시별로 찾는<br /><span className="text-gradient">여행할인백과</span></h1>
              <p>
                새로 등록된 국가와 도시 여행 페이지를 한곳에 모았습니다.
                원하는 지역을 고르면 숙소·입장권과 항공권 검색을 이어서 볼 수 있습니다.
              </p>
            </div>

            <aside className="directory-summary" aria-label="등록된 여행 디렉터리 현황">
              <div>
                <strong>{SORTED_TRAVEL_DIRECTORIES.length}</strong>
                <span>전체 카테고리</span>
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

        <PartnerStrip />

        <section className="information-category-section" id="travel-information" aria-labelledby="information-category-heading">
          <div className="container">
            <div className="directory-section-heading information-category-heading">
              <div>
                <span className="directory-section-kicker">검색 수요 기반 정보 분류</span>
                <h2 id="information-category-heading">여행 할인 정보를 주제별로 찾기</h2>
              </div>
              <p>항공권부터 숙소, 현지 티켓과 출발 전 준비정보까지 한 흐름으로 묶었습니다.</p>
            </div>

            <div className="information-category-grid">
              {INFORMATION_CATEGORIES.map((category) => {
                const Icon = category.icon;
                return (
                  <a className="information-category-card" href={category.href} key={category.title}>
                    <span className="information-category-icon"><Icon size={22} /></span>
                    <span className="information-category-keywords">{category.keywords}</span>
                    <strong>{category.title}</strong>
                    <p>{category.description}</p>
                    <span className="information-category-link">{category.title} 관련 정보 보기 <ArrowRight size={16} /></span>
                  </a>
                );
              })}
            </div>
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
                    <a className="directory-card-image" href={directory.path} tabIndex={-1} aria-hidden="true">
                      <img
                        src={directory.image}
                        alt={`${directory.title} (${directory.name} 여행 풍경)`}
                        width={640}
                        height={426}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="directory-card-rank" aria-hidden="true">NEW {String(index + 1).padStart(2, '0')}</span>
                      <span className={`directory-level-badge directory-level-${directory.level}`} aria-hidden="true">
                        {directory.level === 'country' ? '국가' : '도시'}
                      </span>
                    </a>

                    <div className="directory-card-content">
                      <div className="directory-card-meta">
                        <span><CalendarDays size={15} /> {formatUpdatedAt(directory.updatedAt)} 업데이트</span>
                        <span><FolderTree size={15} /> {directory.path}</span>
                      </div>
                      <span className="directory-card-eyebrow">{directory.eyebrow}</span>
                      <h3><a href={directory.path} className="directory-card-title-link">{directory.title}</a></h3>
                      <p>{directory.summary}</p>

                      <div className="directory-destinations" aria-label={`${directory.name} 등록 여행지`}>
                        {directory.destinations.map((destination) => (
                          <span key={destination}><MapPin size={13} /> {destination}</span>
                        ))}
                      </div>

                      <div className="directory-card-footer">
                        <div className="directory-card-counts">
                          {dealCount > 0 ? (
                            <>
                              <span>등록 상품 <strong>{dealCount}개</strong></span>
                              <span>제휴 연결 <strong>{linkedDealCount}개</strong></span>
                            </>
                          ) : (
                            <span>여행 가이드 · 항공권 검색 제공 중</span>
                          )}
                        </div>
                        <a className="directory-detail-link" href={directory.path}>
                          {directory.name} 여행 정보 보기 <ArrowRight size={18} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <TravelTipsSection
          id="travel-tips"
          eyebrow="출발 전 여행 준비"
          title="여행 준비정보 · 여행꿀팁"
          description="환전과 트래블카드, 공항 라운지, 해외 데이터, 여행자보험까지 공식 안내를 확인해 정리한 글을 트래블쿠폰에서 이어서 볼 수 있습니다."
        />

        <FaqSection
          id="travel-discount-faq"
          eyebrow="여행 할인 정보"
          title="여행할인백과 자주 묻는 질문"
          description="가격 확인과 제휴 링크 이용 전에 알아둘 기준을 정리했습니다."
          items={ROOT_FAQS}
        />
      </main>

      <footer className="directory-footer">
        <div className="container">
          <a href="/" className="brand-logo">
            <Plane className="logo-compass-icon" size={19} />
            <span className="logo-title brand-korean">여행<span className="highlight">할인백과</span></span>
          </a>
          <p>국가와 도시별 여행 정보, 특가 상품, 항공권 검색을 연결합니다.</p>
          <a className="directory-footer-link" href="/japan/#promotions">일본여행 할인코드</a>
          <a className="directory-footer-link" href="/about/">정보 운영 원칙</a>
          <span>© 2026 여행할인백과. All Rights Reserved.</span>
        </div>
      </footer>
    </div>
  );
};
