import React from 'react';
import { Plane, Menu, Bell } from 'lucide-react';

interface NavbarProps {
  latencyMs: number | null;
  isPinging: boolean;
  onMeasurePing: () => void;
  onOpenSubscribe: () => void;
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  latencyMs,
  isPinging,
  onMeasurePing,
  onOpenSubscribe,
  onOpenMobileMenu,
}) => {
  return (
    <header className="navbar" id="main-header">
      <div className="container nav-inner">
        <a href="#" className="brand-logo" id="brand-logo-link">
          <Plane className="logo-compass-icon" size={24} />
          <span className="logo-title">
            Travel<span className="highlight">Promotion</span>
          </span>
          <span className="badge-live-cloud" id="cloud-badge" title="Google Firebase Hosting Global Edge">
            <span className="ping-indicator"></span> Firebase Live
          </span>
        </a>

        <nav className="nav-links">
          <a href="#promotions" className="nav-item">한정 특가 핫딜</a>
          <a href="#destinations" className="nav-item">인기 여행지</a>
          <a href="#cloud-status" className="nav-item">클라우드 인프라</a>
        </nav>

        <div className="nav-actions">
          <div
            className="cdn-latency-pill"
            id="cdn-latency-pill"
            onClick={onMeasurePing}
            title="클릭하여 Google Anycast CDN 엣지 핑 재측정"
          >
            <span className="latency-dot"></span>
            <span>
              {isPinging ? 'CDN 측정 중...' : `CDN 엣지 ${latencyMs ?? 12}ms`}
            </span>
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
