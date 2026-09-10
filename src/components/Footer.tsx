import React from 'react';
import { Plane } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer-site">
      <div className="container footer-grid">
        <div className="footer-col-brand">
          <div className="brand-logo" style={{ marginBottom: 8 }}>
            <Plane className="logo-compass-icon" size={20} />
            <span className="logo-title">
              Travel<span className="highlight">Promotion</span>
            </span>
          </div>
          <p className="footer-brand-desc">
            초고속 Google Firebase Hosting 글로벌 엣지 인프라 기반의 모바일 반응형 프리미엄 여행 프로모션 플랫폼.
          </p>
          <span className="footer-copy">© 2026 Travel Promotion. All Rights Reserved.</span>
        </div>

        <div className="footer-col">
          <h4>인기 여행지 테마</h4>
          <a href="#promotions">발리 풀빌라 슈퍼 핫딜</a>
          <a href="#promotions">파리 & 서유럽 로맨틱 투어</a>
          <a href="#promotions">일본 온천 료칸 패키지</a>
          <a href="#promotions">다낭 럭셔리 비치 리조트</a>
          <a href="#promotions">유럽 얼리버드 직항 항공권</a>
        </div>

        <div className="footer-col">
          <h4>클라우드 인프라 & 콘솔</h4>
          <a href="https://firebase.google.com/docs/hosting" target="_blank" rel="noopener noreferrer">
            Firebase Hosting 공식 문서 ↗
          </a>
          <a href="https://console.firebase.google.com/project/travelpromotion/overview" target="_blank" rel="noopener noreferrer">
            Firebase Console (travelpromotion) ↗
          </a>
          <a href="#cloud-status">Anycast CDN 엣지 상태</a>
        </div>
      </div>
    </footer>
  );
};
