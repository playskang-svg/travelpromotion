import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Deal } from '../types';

interface FeaturedPicksProps {
  large: Deal;
  small: Deal[];
}

const FeaturedTile: React.FC<{ deal: Deal; large?: boolean }> = ({ deal, large }) => (
  <a
    className={`featured-tile${large ? ' featured-tile-large' : ''}`}
    href={deal.affiliateUrl ?? '#promotions'}
    target={deal.affiliateUrl ? '_blank' : undefined}
    rel={deal.affiliateUrl ? 'nofollow sponsored noopener' : undefined}
    title={`${deal.affiliatePartner ?? '판매처'}에서 ${deal.title} 확인`}
  >
    <img src={deal.image} alt={deal.title} loading="lazy" />
    <div className="featured-tile-content">
      <span className="featured-tile-eyebrow">{deal.highlightTag ?? deal.location}</span>
      <h3 className="featured-tile-title">{deal.title}</h3>
      {large && (
        <span className="featured-tile-cta">
          {deal.affiliatePartner ?? '판매처'}에서 실시간 요금 확인 <ArrowUpRight size={15} />
        </span>
      )}
    </div>
  </a>
);

export const FeaturedPicks: React.FC<FeaturedPicksProps> = ({ large, small }) => (
  <section className="section-container featured-picks" aria-labelledby="featured-picks-heading">
    <div className="container">
      <div className="section-header-row">
        <div>
          <span className="section-tag">TODAY&apos;S PICK</span>
          <h2 className="section-title" id="featured-picks-heading">
            지금 가장 많이 찾는 숙소 · 입장권
          </h2>
          <p className="section-desc">
            도쿄·오사카·후쿠오카 숙소와 유니버설 스튜디오 재팬 입장권 중 문의가 꾸준한 상품을 모았습니다.
          </p>
        </div>
      </div>

      <div className="featured-grid">
        <FeaturedTile deal={large} large />
        <div className="featured-grid-small">
          {small.map((deal) => (
            <FeaturedTile deal={deal} key={deal.id} />
          ))}
        </div>
      </div>
    </div>
  </section>
);
