import React from 'react';
import { Deal, CategoryType } from '../types';
import { DealCard } from './DealCard';
import { Flame, Heart, RefreshCw } from 'lucide-react';

interface DealsSectionProps {
  deals: Deal[];
  activeCategory: CategoryType;
  onCategoryChange: (cat: CategoryType) => void;
  likedDealIds: string[];
  onToggleLike: (dealId: string) => void;
  onReserve: (deal: Deal) => void;
  isShowingLikedOnly: boolean;
  onResetFilter: () => void;
}

const CATEGORIES: { label: string; value: CategoryType }[] = [
  { label: '전체보기', value: 'all' },
  { label: '휴양 풀빌라', value: 'resort' },
  { label: '유럽 낭만', value: 'europe' },
  { label: '아시아 힐링', value: 'asia' },
  { label: '특가 항공권', value: 'flight' },
];

export const DealsSection: React.FC<DealsSectionProps> = ({
  deals,
  activeCategory,
  onCategoryChange,
  likedDealIds,
  onToggleLike,
  onReserve,
  isShowingLikedOnly,
  onResetFilter,
}) => {
  return (
    <section className="section-container" id="promotions">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-tag">
              {isShowingLikedOnly ? 'MY WISHLIST' : "TODAY'S FLASH SALE"}
            </span>
            <h2 className="section-title">
              {isShowingLikedOnly ? '내가 찜한 한정 특가 목록' : '실시간 타임 한정 특가 프로모션'}
            </h2>
            <p className="section-desc">
              {isShowingLikedOnly
                ? `총 ${deals.length}개의 마음에 드는 특가 상품이 저장되어 있습니다.`
                : 'Firebase 클라우드에서 실시간 동기화되는 오늘의 슈퍼 얼리버드 핫딜'}
            </p>
          </div>

          {!isShowingLikedOnly && (
            <div className="filter-tab-group" id="filter-tabs">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  className={`filter-tab ${activeCategory === cat.value ? 'active' : ''}`}
                  onClick={() => onCategoryChange(cat.value)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {deals.length === 0 ? (
          <div
            className="glass-card"
            style={{
              padding: '48px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            {isShowingLikedOnly ? (
              <>
                <Heart size={40} color="#ef4444" />
                <h3 style={{ fontSize: '1.25rem' }}>아직 찜한 특가 상품이 없습니다</h3>
                <p style={{ color: '#94a3b8', maxWidth: '360px', fontSize: '0.9rem' }}>
                  마음에 드는 호텔이나 항공권의 하트 아이콘을 눌러 나만의 위시리스트에 담아보세요!
                </p>
              </>
            ) : (
              <>
                <Flame size={40} color="#f59e0b" />
                <h3 style={{ fontSize: '1.25rem' }}>검색 조건과 일치하는 특가가 없습니다</h3>
                <p style={{ color: '#94a3b8', maxWidth: '360px', fontSize: '0.9rem' }}>
                  다른 여행지 키워드나 전체보기 탭을 선택하여 전 세계 한정 특가를 확인해 보세요.
                </p>
              </>
            )}

            <button
              className="btn-primary-gradient"
              onClick={onResetFilter}
              style={{ marginTop: '8px' }}
            >
              <RefreshCw size={15} />
              <span>전체 특가 보기</span>
            </button>
          </div>
        ) : (
          <div className="deals-grid" id="deals-container">
            {deals.map((deal) => (
              <DealCard
                key={deal.id}
                deal={deal}
                isLiked={likedDealIds.includes(deal.id)}
                onToggleLike={onToggleLike}
                onReserve={onReserve}
              />
            ))}
          </div>
        )}

        {/* 공정위 추천·보증 심사지침 — 제휴 링크가 하나라도 있으면 같은 화면에 대가성을 밝힌다 */}
        {deals.some((d) => d.affiliateUrl) && (
          <p className="affiliate-disclosure">
            ‘예약 신청’ 버튼은 제휴 판매처로 연결되며, 이를 통해 예약하면 운영자가 일정액의 수수료를 받을 수 있습니다.
            실제 요금·조건은 판매처 페이지 기준입니다.
          </p>
        )}
      </div>
    </section>
  );
};
