import React from 'react';
import { Sparkles, ShieldCheck, Zap, Globe2, Clock } from 'lucide-react';

interface HeroSectionProps {
  children: React.ReactNode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ children }) => {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-bg-wrapper">
        <img
          src="/assets/hero-travel.jpg"
          alt="Travel Destination Scenery"
          className="hero-bg-img"
        />
        <div className="hero-gradient-overlay"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-eyebrow">
          <Sparkles size={14} className="sparkle-icon" color="#fbbf24" />
          <span>Google Cloud & Firebase 글로벌 엣지 가속 적용</span>
        </div>

        <h1 className="hero-title">
          가장 떠나고 싶었던 순간,<br />
          <span className="text-gradient">독점 특가 프로모션</span>으로 만나보세요
        </h1>

        <p className="hero-subtitle">
          전 세계 럭셔리 리조트부터 최저가 항공권까지. Firebase Hosting의 초고속 CDN을 통해
          지연 없는 실시간 예약과 타임세일 혜택을 제공합니다.
        </p>

        {children}

        {/* Live Highlights Counters */}
        <div className="stats-ribbon">
          <div className="stat-pill">
            <Clock size={16} color="#fbbf24" style={{ marginBottom: 4 }} />
            <strong className="stat-num">최대 68%</strong>
            <span className="stat-desc">시크릿 한정 할인율</span>
          </div>
          <div className="stat-pill">
            <ShieldCheck size={16} color="#34d399" style={{ marginBottom: 4 }} />
            <strong className="stat-num">100%</strong>
            <span className="stat-desc">구글 SSL 보안 암호화</span>
          </div>
          <div className="stat-pill">
            <Zap size={16} color="#38bdf8" style={{ marginBottom: 4 }} />
            <strong className="stat-num">&lt; 20ms</strong>
            <span className="stat-desc">초고속 클라우드 엣지 응답</span>
          </div>
          <div className="stat-pill">
            <Globe2 size={16} color="#a855f7" style={{ marginBottom: 4 }} />
            <strong className="stat-num">24 / 7</strong>
            <span className="stat-desc">원자적 무중단 클라우드 서빙</span>
          </div>
        </div>
      </div>
    </section>
  );
};
