import React, { useMemo } from 'react';
import { Building2, Link2, MapPinned, Tickets } from 'lucide-react';
import { Deal } from '../types';

interface HeroSectionProps {
  children: React.ReactNode;
  deals: Deal[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ children, deals }) => {
  const summary = useMemo(() => {
    const destinations = [...new Set(deals.map((deal) => deal.location.split(' ')[0]))];
    const partners = [...new Set(deals.flatMap((deal) => deal.affiliatePartner ? [deal.affiliatePartner] : []))];
    const linkedDeals = deals.filter((deal) => deal.affiliateUrl).length;

    return { destinations, partners, linkedDeals };
  }, [deals]);

  return (
    <section className="hero-section" id="hero">
      <div className="hero-bg-wrapper">
        <img
          src="/assets/hero-travel.webp"
          alt="일본 여행지 풍경"
          fetchPriority="high"
          decoding="async"
          width={640}
          height={426}
          className="hero-bg-img"
        />
        <div className="hero-gradient-overlay"></div>
      </div>

      <div className="container hero-content">
        <h1 className="hero-title">
          일본 여행 준비를 한곳에서,<br />
          <span className="text-gradient">항공권 검색과 여행 특가</span>를 만나보세요
        </h1>

        <p className="hero-subtitle">
          현재 {summary.destinations.join('·')}의 숙소와 입장권 {deals.length}개를 소개합니다.
          원하는 일정의 항공권도 바로 검색할 수 있습니다.
        </p>

        {children}

        {/* 현재 등록된 상품 데이터에서 자동 계산하는 여행 현황 */}
        <div className="stats-ribbon">
          <div className="stat-pill">
            <Tickets size={16} color="#fbbf24" style={{ marginBottom: 4 }} />
            <strong className="stat-num">{deals.length}개</strong>
            <span className="stat-desc">현재 등록된 여행 상품</span>
          </div>
          <div className="stat-pill">
            <MapPinned size={16} color="#34d399" style={{ marginBottom: 4 }} />
            <strong className="stat-num">{summary.destinations.length}곳</strong>
            <span className="stat-desc">{summary.destinations.join('·')} 여행지</span>
          </div>
          <div className="stat-pill">
            <Building2 size={16} color="#38bdf8" style={{ marginBottom: 4 }} />
            <strong className="stat-num">{summary.partners.length}곳</strong>
            <span className="stat-desc">{summary.partners.join('·')} 예약 연결</span>
          </div>
          <div className="stat-pill">
            <Link2 size={16} color="#a855f7" style={{ marginBottom: 4 }} />
            <strong className="stat-num">{summary.linkedDeals}/{deals.length}</strong>
            <span className="stat-desc">제휴 예약 링크 연결</span>
          </div>
        </div>
      </div>
    </section>
  );
};
