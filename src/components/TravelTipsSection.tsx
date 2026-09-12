import React from 'react';
import { ArrowUpRight, BookOpen, CreditCard, Plane, Smartphone } from 'lucide-react';
import { RELATED_SITES } from '../data/sites';
import { TRAVEL_TIPS, TravelTipTopic, tipUrl } from '../data/travelTips';

const TOPIC_ICON: Record<TravelTipTopic, typeof BookOpen> = {
  '환전·카드': CreditCard,
  '공항·라운지': Plane,
  '로밍·유심': Smartphone,
  '여행 준비': BookOpen,
};

interface TravelTipsSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  /** 특정 글만 보여줄 때 slug 목록. 없으면 전체. */
  slugs?: string[];
}

export const TravelTipsSection: React.FC<TravelTipsSectionProps> = ({ id, eyebrow, title, description, slugs }) => {
  const tips = slugs ? TRAVEL_TIPS.filter((tip) => slugs.includes(tip.slug)) : TRAVEL_TIPS;

  return (
    <section className="information-category-section travel-tips-section" id={id} aria-labelledby={`${id}-heading`}>
      <div className="container">
        <div className="directory-section-heading information-category-heading">
          <div>
            <span className="directory-section-kicker">{eyebrow}</span>
            <h2 id={`${id}-heading`}>{title}</h2>
          </div>
          <p>{description}</p>
        </div>

        <div className="travel-tips-grid">
          {tips.map((tip) => {
            const Icon = TOPIC_ICON[tip.topic];
            return (
              <a className="information-category-card travel-tip-card" href={tipUrl(tip.slug)} key={tip.slug}>
                <span className="information-category-keywords">
                  <Icon size={13} /> {tip.topic}
                </span>
                <strong>{tip.title}</strong>
                <p>{tip.summary}</p>
                <span className="information-category-link">
                  트래블쿠폰 여행꿀팁에서 읽기 <ArrowUpRight size={15} />
                </span>
              </a>
            );
          })}
        </div>

        <a className="travel-tips-more" href={RELATED_SITES.travelCouponTips}>
          여행꿀팁 전체 보기 <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
};
