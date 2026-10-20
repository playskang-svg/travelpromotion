import React, { useState, useEffect } from 'react';
import { Heart, Clock, CheckCircle2 } from 'lucide-react';
import { Deal } from '../types';

interface DealCardProps {
  deal: Deal;
  isLiked: boolean;
  onToggleLike: (dealId: string) => void;
  onReserve: (deal: Deal) => void;
}

export const DealCard: React.FC<DealCardProps> = ({
  deal,
  isLiked,
  onToggleLike,
  onReserve,
}) => {
  const [remainingSeconds, setRemainingSeconds] = useState<number>(deal.initialSeconds ?? 0);

  useEffect(() => {
    if (!deal.initialSeconds) return;
    const timer = setInterval(() => {
      setRemainingSeconds((prev: number) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [deal.initialSeconds]);

  const formatTime = (totalSec: number) => {
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  };

  // 판매처에서 확인한 값이 있을 때만 숫자를 보인다. 없으면 '판매처에서 확인' 안내로 대신한다.
  const hasPrice = deal.salePrice != null;

  return (
    <article className="deal-card glass-card" id={`deal-${deal.id}`}>
      <div className="card-thumb-wrapper">
        <img
          src={deal.image}
          alt={deal.title}
          className="card-thumb"
          loading="lazy"
          onError={(e) => {
            // fallback to local hero image if external fails
            (e.target as HTMLImageElement).src = '/assets/hero-travel.webp';
          }}
        />

        {deal.discountRate != null && <div className="badge-discount">-{deal.discountRate}%</div>}

        {deal.highlightTag && (
          <div className="badge-tag-highlight">{deal.highlightTag}</div>
        )}

        {deal.initialSeconds != null && (
          <div className="timer-pill">
            <Clock size={12} color="#fbbf24" />
            <span>마감까지 {formatTime(remainingSeconds)}</span>
          </div>
        )}

        {deal.imageCredit && (
          <span className="photo-credit">Photo: {deal.imageCredit} / Unsplash</span>
        )}

        <button
          className={`btn-like-heart ${isLiked ? 'liked' : ''}`}
          aria-label={`${deal.title} 찜하기`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleLike(deal.id);
          }}
        >
          <Heart size={18} fill={isLiked ? '#ef4444' : 'none'} color={isLiked ? '#ef4444' : '#fff'} />
        </button>
      </div>

      <div className="card-content">
        <div className="card-loc-rating">
          <span className="card-loc">
            <span>{deal.countryFlag}</span>
            <span>{deal.location}</span>
          </span>
          {deal.rating != null && (
            <span className="card-rating">
              ★ {deal.rating.toFixed(2)} ({deal.reviewCount ?? 0}개)
            </span>
          )}
        </div>

        <h3 className="card-title" title={deal.title}>
          {deal.title}
        </h3>

        <ul className="card-inclusions">
          {deal.inclusions.map((item, idx) => (
            <li key={idx} className="card-inclusion-item">
              <CheckCircle2 size={13} className="inclusion-check" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="card-price-row">
          {hasPrice ? (
            <div>
              {deal.originalPrice != null && (
                <span className="price-origin">{deal.originalPrice.toLocaleString('ko-KR')}원</span>
              )}
              <div className="price-sale">
                <span className="num">{deal.salePrice!.toLocaleString('ko-KR')}</span>
                <span className="unit">원~</span>
              </div>
            </div>
          ) : (
            <div className="price-note">
              요금은 날짜별로 달라요
              <br />
              <strong>{deal.affiliatePartner ?? '판매처'}에서 실시간 확인</strong>
            </div>
          )}

          {deal.affiliateUrl ? (
            <a
              className="btn-reserve"
              href={deal.affiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener"
              title={`${deal.affiliatePartner ?? '제휴 판매처'}에서 예약`}
            >
              예약 신청
            </a>
          ) : (
            <button
              className="btn-reserve"
              onClick={() => onReserve(deal)}
            >
              예약 신청
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
