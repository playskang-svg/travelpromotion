import React, { useState } from 'react';
import { MapPin, Tag, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { SearchFilterState } from '../types';

interface SearchWidgetProps {
  filters: SearchFilterState;
  onFilterChange: (filters: SearchFilterState) => void;
  onSearchSubmit: () => void;
}

const QUICK_TAGS = [
  { label: '발리 풀빌라', value: '발리' },
  { label: '파리 에펠탑', value: '파리' },
  { label: '후지산 료칸', value: '후지산' },
  { label: '유럽 직항 항공', value: '유럽' },
  { label: '다낭 비치 빌라', value: '다낭' },
];

export const SearchWidget: React.FC<SearchWidgetProps> = ({
  filters,
  onFilterChange,
  onSearchSubmit,
}) => {
  const [isSearching, setIsSearching] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      onSearchSubmit();
    }, 350);
  };

  const handleQuickTag = (val: string) => {
    onFilterChange({ ...filters, destination: val });
    onSearchSubmit();
  };

  return (
    <div className="search-widget-card glass-card" id="search-widget">
      <form onSubmit={handleSubmit} className="search-form-row">
        <div className="search-field">
          <label htmlFor="input-dest">
            <MapPin size={13} color="#f59e0b" /> 여행지
          </label>
          <input
            type="text"
            id="input-dest"
            placeholder="발리, 파리, 일본, 다낭..."
            value={filters.destination}
            onChange={(e) =>
              onFilterChange({ ...filters, destination: e.target.value })
            }
          />
        </div>

        <div className="divider-v" />

        <div className="search-field">
          <label htmlFor="select-type">
            <Tag size={13} color="#06b6d4" /> 테마 카테고리
          </label>
          <select
            id="select-type"
            value={filters.theme}
            onChange={(e) =>
              onFilterChange({ ...filters, theme: e.target.value })
            }
          >
            <option value="all">전체 특가</option>
            <option value="resort">풀빌라 / 5성급 리조트</option>
            <option value="europe">유럽 낭만 패키지</option>
            <option value="asia">아시아 힐링 온천</option>
            <option value="flight">얼리버드 특가 항공</option>
          </select>
        </div>

        <div className="divider-v" />

        <div className="search-field">
          <label htmlFor="select-period">
            <Calendar size={13} color="#10b981" /> 출발 일정
          </label>
          <select
            id="select-period"
            value={filters.period}
            onChange={(e) =>
              onFilterChange({ ...filters, period: e.target.value })
            }
          >
            <option value="all">전체 출발 일정</option>
            <option value="next-month">이번 달 & 다음 달 출발</option>
            <option value="summer">얼리버드 휴가 특가</option>
            <option value="weekend">주말 깜짝 번개 출발</option>
          </select>
        </div>

        <button type="submit" className="btn-search" id="btn-search-trigger">
          {isSearching ? (
            <span>검색 중...</span>
          ) : (
            <>
              <span>프로모션 검색</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </form>

      {/* Quick Filter Tag Buttons */}
      <div className="quick-tags-container">
        <span className="quick-tag-label">추천 핫딜:</span>
        {QUICK_TAGS.map((tag) => (
          <button
            key={tag.value}
            type="button"
            className={`quick-tag-btn ${
              filters.destination === tag.value ? 'active' : ''
            }`}
            onClick={() => handleQuickTag(tag.value)}
          >
            <Sparkles size={11} style={{ display: 'inline', marginRight: 4 }} />
            {tag.label}
          </button>
        ))}
        {filters.destination && (
          <button
            type="button"
            className="quick-tag-btn"
            style={{ color: '#ef4444' }}
            onClick={() => {
              onFilterChange({ ...filters, destination: '' });
              onSearchSubmit();
            }}
          >
            ✕ 검색어 초기화
          </button>
        )}
      </div>
    </div>
  );
};
