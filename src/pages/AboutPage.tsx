import React from 'react';
import { BadgeCheck, ExternalLink, Plane, RefreshCw, ShieldCheck } from 'lucide-react';

export const AboutPage: React.FC = () => (
  <div className="about-page">
    <header className="navbar">
      <div className="container nav-inner">
        <a href="/" className="brand-logo" aria-label="여행할인백과 홈">
          <Plane className="logo-compass-icon" size={24} />
          <span className="logo-title brand-korean">여행<span className="highlight">할인백과</span></span>
        </a>
        <a href="/" className="about-home-link">여행정보 보기</a>
      </div>
    </header>

    <main className="about-main">
      <section className="container about-hero">
        <span>ABOUT TRAVEL SAVINGS GUIDE</span>
        <h1>여행할인백과 정보 운영 원칙</h1>
        <p>
          여행할인백과는 국가와 도시별로 흩어진 항공권, 숙소, 투어·입장권과 할인 정보를
          사용자가 비교하고 확인하기 쉬운 구조로 정리합니다.
        </p>
        <time dateTime="2026-09-11">최종 수정: 2026년 9월 11일</time>
      </section>

      <section className="container about-principles" aria-label="정보 운영 원칙">
        <article>
          <BadgeCheck size={24} />
          <h2>확인된 연결만 사용</h2>
          <p>상품명과 연결 목적지가 일치하는 예약 링크만 등록하며, 확인되지 않은 할인율이나 가격은 만들지 않습니다.</p>
        </article>
        <article>
          <RefreshCw size={24} />
          <h2>변동 정보는 판매처 기준</h2>
          <p>요금, 재고, 취소와 환불 조건은 일정과 인원에 따라 달라지므로 최종 예약 화면을 기준으로 안내합니다.</p>
        </article>
        <article>
          <ShieldCheck size={24} />
          <h2>제휴 관계 공개</h2>
          <p>일부 링크로 예약이 이루어지면 수수료를 받을 수 있습니다. 이용자에게 별도 비용을 더하지 않습니다.</p>
          <p>호텔·패키지·가이드투어 링크는 네이버 쇼핑 커넥트·여행 커넥트 활동의 일환으로, 예약이 이루어지면 일정액의 수수료를 제공받을 수 있습니다. 상품 가격·출발일은 표기한 기준일 시점의 값이며 판매처 화면의 최종 내용을 확인해야 합니다.</p>
        </article>
      </section>

      <section className="container about-sources">
        <h2>예약과 가격 확인</h2>
        <p>
          여행할인백과는 예약을 직접 처리하지 않습니다. 항공권은 트립닷컴, 숙소와 입장권은 각 카드에 표시된
          판매처에서 최신 가격과 이용 조건을 확인합니다.
        </p>
        <a href="/japan/">일본 여행 정보 보기 <ExternalLink size={16} /></a>
      </section>
    </main>

    <footer className="directory-footer about-footer">
      <div className="container">
        <a href="/" className="brand-logo">
          <Plane className="logo-compass-icon" size={19} />
          <span className="logo-title brand-korean">여행<span className="highlight">할인백과</span></span>
        </a>
        <p>확인할 수 있는 여행 할인 정보를 명확한 기준으로 정리합니다.</p>
        <span>© 2026 여행할인백과. All Rights Reserved.</span>
      </div>
    </footer>
  </div>
);
