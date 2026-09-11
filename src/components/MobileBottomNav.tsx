import React from 'react';
import { Compass, Flame, Search, Heart, TicketPercent } from 'lucide-react';
import { RELATED_SITES } from '../data/sites';

interface MobileBottomNavProps {
  likedCount: number;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onFilterLiked: () => void;
  isShowingLikedOnly: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  likedCount,
  activeSection,
  onNavigate,
  onFilterLiked,
  isShowingLikedOnly,
}) => {
  return (
    <nav className="mobile-bottom-nav" aria-label="모바일 하단 탐색바">
      <button
        className={`bottom-nav-item ${activeSection === 'hero' && !isShowingLikedOnly ? 'active' : ''}`}
        onClick={() => onNavigate('hero')}
      >
        <Compass size={20} />
        <span>홈</span>
      </button>

      <button
        className={`bottom-nav-item ${activeSection === 'promotions' && !isShowingLikedOnly ? 'active' : ''}`}
        onClick={() => onNavigate('promotions')}
      >
        <Flame size={20} />
        <span>특가핫딜</span>
      </button>

      <button
        className={`bottom-nav-item ${activeSection === 'search' ? 'active' : ''}`}
        onClick={() => onNavigate('search')}
      >
        <Search size={20} />
        <span>검색</span>
      </button>

      <a
        className="bottom-nav-item"
        href={RELATED_SITES.travelCoupon}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="트래블쿠폰 여행 할인코드 사이트 열기"
      >
        <TicketPercent size={20} />
        <span>할인쿠폰</span>
      </a>

      <button
        className={`bottom-nav-item ${isShowingLikedOnly ? 'active' : ''}`}
        onClick={onFilterLiked}
      >
        <Heart size={20} />
        <span>찜목록</span>
        {likedCount > 0 && <span className="bottom-badge">{likedCount}</span>}
      </button>
    </nav>
  );
};
