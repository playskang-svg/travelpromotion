import React from 'react';
import { ExternalLink } from 'lucide-react';

interface Partner {
  name: string;
  href: string;
}

const JAPAN_PARTNERS: Partner[] = [
  { name: '아고다 숙소 할인', href: '/japan/#promotions' },
  { name: '클룩 입장권 할인', href: '/japan/?cat=ticket#promotions' },
  { name: '트립닷컴 항공권', href: '/japan/#search-widget' },
];

interface PartnerStripProps {
  partners?: Partner[];
}

export const PartnerStrip: React.FC<PartnerStripProps> = ({ partners = JAPAN_PARTNERS }) => {
  const trackPartners = [...partners, ...partners];

  return (
    <div className="partner-strip" aria-label="제휴 판매처 바로가기">
      <div className="container">
        <span className="partner-strip-label">제휴 판매처</span>
        <div className="partner-track" aria-hidden={false}>
          {trackPartners.map((partner, index) => (
            <a className="partner-badge" href={partner.href} key={`${partner.name}-${index}`}>
              {partner.name}
              <ExternalLink size={13} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
