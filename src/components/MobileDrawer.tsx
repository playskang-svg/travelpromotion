import React from 'react';
import { X, Plane, Flame, MapPin, Bell, Heart, TicketPercent, Globe2, BookOpen } from 'lucide-react';
import { RELATED_SITES } from '../data/sites';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSubscribe: () => void;
  likedCount: number;
  dealCount: number;
  onScrollToLikes: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  onOpenSubscribe,
  likedCount,
  dealCount,
  onScrollToLikes,
}) => {
  return (
    <>
      <div
        className={`mobile-drawer-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <div className={`mobile-drawer ${isOpen ? 'active' : ''}`}>
        <div>
          <div className="drawer-header">
            <div className="brand-logo">
              <Plane className="logo-compass-icon" size={20} />
              <span className="logo-title brand-korean">
                여행<span className="highlight">할인백과</span>
              </span>
            </div>
            <button
              className="modal-close"
              style={{ position: 'static' }}
              onClick={onClose}
              aria-label="메뉴 닫기"
            >
              <X size={20} />
            </button>
          </div>

          <div className="drawer-nav">
            <a href="/" className="drawer-nav-item">
              <Globe2 size={18} color="#34d399" />
              <span>여행지</span>
            </a>
            <a
              href="#promotions"
              className="drawer-nav-item"
              onClick={onClose}
            >
              <Flame size={18} color="#f59e0b" />
              <span>숙소·입장권</span>
            </a>
            <a
              href="#search-widget"
              className="drawer-nav-item"
              onClick={onClose}
            >
              <MapPin size={18} color="#06b6d4" />
              <span>항공권</span>
            </a>
            <a href="/#travel-information" className="drawer-nav-item">
              <BookOpen size={18} color="#38bdf8" />
              <span>여행정보</span>
            </a>
            <a
              href={RELATED_SITES.travelCoupon}
              className="drawer-nav-item"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
            >
              <TicketPercent size={18} color="#a855f7" />
              <span>여행 할인쿠폰</span>
            </a>
            <button
              className="drawer-nav-item"
              style={{ width: '100%', border: 'none', cursor: 'pointer', textAlign: 'left' }}
              onClick={() => {
                onClose();
                onScrollToLikes();
              }}
            >
              <Heart size={18} color="#ef4444" />
              <span>내가 찜한 특가 ({likedCount}개)</span>
            </button>
          </div>
        </div>

        <div className="drawer-footer">
          <button
            className="btn-primary-gradient"
            style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
            onClick={() => {
              onClose();
              onOpenSubscribe();
            }}
          >
            <Bell size={16} />
            <span>특가 얼리버드 알림 받기</span>
          </button>
          <div style={{ fontSize: '0.74rem', color: '#64748b', textAlign: 'center', marginTop: '12px' }}>
            현재 등록된 여행 상품 {dealCount}개
          </div>
        </div>
      </div>
    </>
  );
};
