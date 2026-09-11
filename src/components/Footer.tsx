import React from 'react';
import { Plane } from 'lucide-react';
import { Deal } from '../types';
import { RELATED_SITES } from '../data/sites';

interface FooterProps {
  deals: Deal[];
}

export const Footer: React.FC<FooterProps> = ({ deals }) => {
  const destinations = [...new Set(deals.map((deal) => deal.location.split(' ')[0]))];
  const partners = [...new Set(deals.flatMap((deal) => deal.affiliatePartner ? [deal.affiliatePartner] : []))];

  return (
    <footer className="footer-site">
      <div className="container footer-grid">
        <div className="footer-col-brand">
          <a href="/" className="brand-logo" style={{ marginBottom: 8 }}>
            <Plane className="logo-compass-icon" size={20} />
            <span className="logo-title">
              Travel<span className="highlight">Promotion</span>
            </span>
          </a>
          <p className="footer-brand-desc">
            일본 인기 여행지의 숙소·입장권과 항공권 검색을 한곳에 모은 여행 특가 안내 페이지입니다.
          </p>
          <span className="footer-copy">© 2026 Travel Promotion. All Rights Reserved.</span>
        </div>

        <div className="footer-col">
          <h4>현재 여행지</h4>
          {destinations.map((destination) => (
            <a key={destination} href="#promotions">{destination} 상품 보기</a>
          ))}
        </div>

        <div className="footer-col">
          <h4>예약 연결</h4>
          {partners.map((partner) => (
            <a key={partner} href="#promotions">{partner} 상품 보기</a>
          ))}
          <a href="#search-widget">트립닷컴 항공권 검색</a>
          <a href={RELATED_SITES.travelCoupon} target="_blank" rel="noopener noreferrer">
            트래블쿠폰 할인코드 모음 ↗
          </a>
        </div>
      </div>
    </footer>
  );
};
