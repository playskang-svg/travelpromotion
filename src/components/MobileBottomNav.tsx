import React from 'react';
import { Compass, Flame, Search, Heart, Server } from 'lucide-react';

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

      <button
        className={`bottom-nav-item ${isShowingLikedOnly ? 'active' : ''}`}
        onClick={onFilterLiked}
      >
        <Heart size={20} />
        <span>찜목록</span>
        {likedCount > 0 && <span className="bottom-badge">{likedCount}</span>}
      </button>

      <button
        className={`bottom-nav-item ${activeSection === 'cloud' && !isShowingLikedOnly ? 'active' : ''}`}
        onClick={() => onNavigate('cloud-status')}
      >
        <Server size={20} />
        <span>인프라</span>
      </button>
    </nav>
  );
};
