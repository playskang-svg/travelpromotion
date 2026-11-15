import React from 'react';
import {
  TRAVEL_CONNECT_DISCLOSURE,
  TRAVEL_CONNECT_UPDATED_AT,
  formatKoreanDate,
  formatWon,
  getTravelConnectItems,
} from '../data/travelConnect';

export interface TravelConnectGroup {
  /** 메뉴에서 바로 이동하는 앵커 id (예: tc-tokyo) */
  id: string;
  label: string;
  ids: string[];
}

interface TravelConnectSectionProps {
  /** 국가 페이지 전체 앵커: #travel-connect */
  id?: string;
  title: string;
  description: string;
  groups: TravelConnectGroup[];
}

const KIND_LABEL = { package: '해외패키지', guide: '가이드투어' } as const;

/**
 * 네이버 여행 커넥트(호텔 포함 패키지·가이드투어) 상품 블록.
 * 링크는 텍스트가 아니라 버튼 이미지로 걸고, 가격은 기준일을 함께 적는다.
 */
export const TravelConnectSection: React.FC<TravelConnectSectionProps> = ({
  id = 'travel-connect',
  title,
  description,
  groups,
}) => {
  const checked = formatKoreanDate(TRAVEL_CONNECT_UPDATED_AT);
  return (
    <section className="information-category-section tc-section" id={id} aria-labelledby={`${id}-heading`}>
      <div className="container">
        <div className="directory-section-heading information-category-heading">
          <div>
            <span className="directory-section-kicker">여행커넥트 · 호텔·패키지·가이드투어</span>
            <h2 id={`${id}-heading`}>{title}</h2>
          </div>
          <p>{description}</p>
        </div>

        {groups.map((group) => (
          <div className="tc-group" id={group.id} key={group.id}>
            <h3 className="tc-group-title">{group.label}</h3>
            <div className="tc-grid">
              {getTravelConnectItems(group.ids).map((item) => (
                <article className="tc-card" key={item.id}>
                  <span className={`tc-badge tc-badge-${item.kind}`}>
                    {KIND_LABEL[item.kind]}
                    {item.duration ? ` · ${item.duration}` : ''}
                  </span>
                  <strong>{item.shortTitle}</strong>
                  <p>{item.highlights}</p>
                  <p className="tc-price">
                    {item.salePrice ? (
                      <>
                        {formatWon(item.salePrice)}
                        <small> 부터 · 1인 기준 {checked} 확인</small>
                      </>
                    ) : (
                      <>
                        정상가 {item.originalPrice ? formatWon(item.originalPrice) : '확인 필요'}
                        <small> · {checked} 확인</small>
                      </>
                    )}
                  </p>
                  {item.departureDate && (
                    <p className="tc-date">
                      링크 기준 출발일 {formatKoreanDate(item.departureDate)} · 다른 날짜는 예약 화면에서 확인
                    </p>
                  )}
                  <a
                    className="tc-button"
                    href={item.url}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    aria-label={`${item.shortTitle} 네이버 여행에서 일정·가격 확인하기 (새 창)`}
                  >
                    <img
                      src="/assets/btn-travel.webp"
                      alt={`${item.shortTitle} 일정·가격 확인하기`}
                      width={300}
                      height={90}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                </article>
              ))}
            </div>
          </div>
        ))}

        <p className="tc-disclosure">
          {TRAVEL_CONNECT_DISCLOSURE} 가격·잔여 좌석·출발일은 {checked} 기준이며 예약 시점에 달라질 수 있으니 네이버 여행 상품 화면의
          최종 내용을 확인하세요.
        </p>
      </div>
    </section>
  );
};
