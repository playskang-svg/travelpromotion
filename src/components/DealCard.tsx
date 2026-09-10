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
  const [remainingSeconds, setRemainingSeconds] = useState<number>(deal.initialSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingSeconds((prev: number) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSec: number) => {
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  };

  const formattedSalePrice = deal.salePrice.toLocaleString('ko-KR');
  const formattedOriginPrice = deal.originalPrice.toLocaleString('ko-KR');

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
            (e.target as HTMLImageElement).src = '/assets/hero-travel.jpg';
          }}
        />

        <div className="badge-discount">-{deal.discountRate}%</div>

        {deal.highlightTag && (
          <div className="badge-tag-highlight">{deal.highlightTag}</div>
        )}

        <div className="timer-pill">
          <Clock size={12} color="#fbbf24" />
          <span>마감까지 {formatTime(remainingSeconds)}</span>
        </div>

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
          <span className="card-rating">
            ★ {deal.rating.toFixed(2)} ({deal.reviewCount}개)
          </span>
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
          <div>
            <span className="price-origin">{formattedOriginPrice}원</span>
            <div className="price-sale">
              <span className="num">{formattedSalePrice}</span>
              <span className="unit">원~</span>
            </div>
          </div>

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
