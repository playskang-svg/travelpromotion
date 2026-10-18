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
            <span className="logo-title brand-korean">
              여행<span className="highlight">할인백과</span>
            </span>
          </a>
          <p className="footer-brand-desc">
            일본·베트남·발리 등 인기 여행지의 숙소·입장권 정보와 항공권 검색을 한곳에 모은 여행 특가 안내 페이지입니다.
          </p>
          <p className="footer-affiliate-disclosure">
            일부 링크를 통해 예약이 이루어지면 수수료를 받을 수 있습니다.
          </p>
          <span className="footer-copy">© 2026 여행할인백과. All Rights Reserved.</span>
        </div>

        {destinations.length > 0 && (
          <div className="footer-col">
            <h4>현재 여행지</h4>
            {destinations.map((destination) => (
              <a key={destination} href="#promotions">{destination} 상품 보기</a>
            ))}
          </div>
        )}

        <div className="footer-col">
          <h4>예약 연결</h4>
          {partners.map((partner) => (
            <a key={partner} href="#promotions">{partner} 상품 보기</a>
          ))}
          <a href="#search-widget">트립닷컴 항공권 검색</a>
        </div>

        <div className="footer-col">
          <h4>카테고리</h4>
          <a href="/japan/?cat=tokyo#promotions">일본여행 할인코드</a>
          <a href="/vietnam/#danang">베트남 다낭·하노이 가이드</a>
          <a href="/bali/#ubud">발리 여행 가이드</a>
          <a href="#search-widget">항공권 할인</a>
          <a href="/#travel-tips">여행 준비정보</a>
          <a href={RELATED_SITES.travelCoupon} target="_blank" rel="noopener noreferrer">
            여행 할인쿠폰 ↗
          </a>
          <a href="https://japan.noluga.com/">일본여행 준비 가이드</a>
          <a href="https://noluga.com/">놀러가 · 국내여행</a>
          <a href="https://vpn.adbles.com/">해외여행 VPN 비교</a>
          <a href="/about/">정보 운영 원칙</a>
        </div>
      </div>
    </footer>
  );
};
