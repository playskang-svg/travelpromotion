import React from 'react';
import { X, Plane, MapPin, Bell, Heart, TicketPercent, BookOpen, Building2 } from 'lucide-react';
import { RELATED_SITES } from '../data/sites';
import { NAV_GROUPS } from '../data/navGroups';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSubscribe: () => void;
  likedCount: number;
  dealCount: number;
  onScrollToLikes: () => void;
  /** 찜 목록은 상품(딜)이 있는 페이지에서만 의미가 있어 가이드형 페이지에서는 숨긴다 */
  showLikedButton?: boolean;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  onOpenSubscribe,
  likedCount,
  dealCount,
  onScrollToLikes,
  showLikedButton = true,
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
            {NAV_GROUPS.map((group) => (
              <div className="drawer-nav-group" key={group.key}>
                <span className="drawer-nav-group-title">
                  <Building2 size={14} /> {group.label}
                </span>
                <div className="drawer-nav-sub">
                  {group.items.map((item) => (
                    <a href={item.href} className="drawer-nav-item" onClick={onClose} key={item.href}>
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}

            <a
              href="#search-widget"
              className="drawer-nav-item"
              onClick={onClose}
            >
              <MapPin size={18} color="#06b6d4" />
              <span>항공권 할인</span>
            </a>
            <a href="/#travel-tips" className="drawer-nav-item">
              <BookOpen size={18} color="#38bdf8" />
              <span>여행 준비정보</span>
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
            {showLikedButton && (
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
            )}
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
          {dealCount > 0 && (
            <div style={{ fontSize: '0.74rem', color: '#64748b', textAlign: 'center', marginTop: '12px' }}>
              현재 등록된 여행 상품 {dealCount}개
            </div>
          )}
        </div>
      </div>
    </>
  );
};
