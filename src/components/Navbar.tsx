import React from 'react';
import { Plane, Menu, Bell, Tags, ChevronDown } from 'lucide-react';
import { RELATED_SITES } from '../data/sites';

interface NavbarProps {
  dealCount: number;
  onOpenSubscribe: () => void;
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  dealCount,
  onOpenSubscribe,
  onOpenMobileMenu,
}) => {
  return (
    <header className="navbar" id="main-header">
      <div className="container nav-inner">
        <a href="/" className="brand-logo" id="brand-logo-link" aria-label="여행할인백과 홈">
          <Plane className="logo-compass-icon" size={24} />
          <span className="logo-title brand-korean">
            여행<span className="highlight">할인백과</span>
          </span>
        </a>

        <nav className="nav-links">
          <details className="nav-item-group">
            <summary className="nav-item nav-item-trigger">
              일본여행 할인코드 <ChevronDown size={14} />
            </summary>
            <div className="nav-dropdown">
              <a href="/japan/?cat=tokyo#promotions" className="nav-dropdown-item">도쿄 숙소 할인코드</a>
              <a href="/japan/?cat=osaka#promotions" className="nav-dropdown-item">오사카 숙소 할인코드</a>
              <a href="/japan/?cat=fukuoka#promotions" className="nav-dropdown-item">후쿠오카 숙소 할인코드</a>
              <a href="/japan/?cat=ticket#promotions" className="nav-dropdown-item">유니버설 스튜디오 입장권</a>
              <a href="/japan/#promotions" className="nav-dropdown-item nav-dropdown-all">전체 보기</a>
            </div>
          </details>
          <a href="#search-widget" className="nav-item">항공권 할인</a>
          <a href="/#travel-tips" className="nav-item">여행 준비정보</a>
          <a
            href={RELATED_SITES.travelCoupon}
            className="nav-item nav-item-coupon"
            target="_blank"
            rel="noopener noreferrer"
          >
            여행 할인쿠폰
          </a>
        </nav>

        <div className="nav-actions">
          <div className="deal-count-pill" aria-label={`현재 등록된 여행 상품 ${dealCount}개`}>
            <Tags size={14} />
            <span>등록 특가 {dealCount}개</span>
          </div>

          <button
            className="btn-primary-gradient"
            id="btn-subscribe-modal"
            onClick={onOpenSubscribe}
          >
            <Bell size={15} />
            <span>특가 알림</span>
          </button>

          <button
            className="mobile-menu-btn"
            id="btn-mobile-menu"
            aria-label="모바일 메뉴 열기"
            onClick={onOpenMobileMenu}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
};
