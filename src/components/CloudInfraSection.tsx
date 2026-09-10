import React, { useRef, useEffect } from 'react';
import { Globe2, Zap, RefreshCw } from 'lucide-react';
import { CliLogEntry } from '../types';

interface CloudInfraSectionProps {
  logs: CliLogEntry[];
  isPinging: boolean;
  onMeasurePing: () => void;
}

export const CloudInfraSection: React.FC<CloudInfraSectionProps> = ({
  logs,
  isPinging,
  onMeasurePing,
}) => {
  const consoleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <section className="section-container cloud-section" id="cloud-status">
      <div className="container">
        <div className="section-header-row center">
          <div>
            <span className="section-tag">POWERED BY GOOGLE CLOUD</span>
            <h2 className="section-title">Firebase Hosting 클라우드 인프라</h2>
            <p className="section-desc">
              전 세계 수백 개의 Google Anycast 엣지 캐시를 통해 초저지연 트래픽을 원자적으로 처리합니다.
            </p>
          </div>
        </div>

        <div className="infra-grid">
          {/* Live Edge Status */}
          <div className="infra-card glass-card">
            <div className="infra-header">
              <div className="infra-icon">
                <Globe2 size={24} />
              </div>
              <div>
                <h4>글로벌 Anycast Edge CDN</h4>
                <span className="subtext">Google Global Backbone Network</span>
              </div>
            </div>

            <div className="infra-metrics">
              <div className="metric-item">
                <span className="metric-label">연결 리전</span>
                <span className="metric-val text-green">Seoul (asia-northeast3)</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">SSL 암호화</span>
                <span className="metric-val text-green">TLS 1.3 / HTTP/2 Active</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">배포 상태</span>
                <span className="metric-val text-yellow" id="infra-deploy-status">
                  Live in Production
                </span>
              </div>
            </div>
          </div>

          {/* Atomic Deployment Status */}
          <div className="infra-card glass-card">
            <div className="infra-header">
              <div className="infra-icon">
                <Zap size={24} />
              </div>
              <div>
                <h4>원자적 배포 (Atomic Deploy)</h4>
                <span className="subtext">Zero-Downtime Rollout</span>
              </div>
            </div>

            <div className="infra-metrics">
              <div className="metric-item">
                <span className="metric-label">커스텀 도메인</span>
                <span className="metric-val text-yellow">travelpromotion.tipspedia.kr</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">클라우드 엣지</span>
                <span className="metric-val text-cyan">Global Anycast Edge Network</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">롤백 지원</span>
                <span className="metric-val text-green">1-Click Instant Rollback</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cloud CLI Terminal Box */}
        <div className="cli-box glass-card">
          <div className="cli-top">
            <div className="cli-dots">
              <span className="c-dot red"></span>
              <span className="c-dot yellow"></span>
              <span className="c-dot green"></span>
            </div>
            <span className="cli-title">firebase-hosting-live-deploy</span>
            <div className="cli-controls">
              <button
                className="btn-cli-action"
                id="btn-run-ping"
                onClick={onMeasurePing}
                disabled={isPinging}
              >
                <RefreshCw size={12} className={isPinging ? 'logo-compass-icon' : ''} />
                <span>{isPinging ? '측정 중...' : 'CDN 엣지 핑 재측정'}</span>
              </button>
            </div>
          </div>

          <div className="cli-console" id="cli-output" ref={consoleRef}>
            {logs.map((log) => (
              <div key={log.id} className={`c-line ${log.type}`}>
                <span style={{ opacity: 0.5, marginRight: 8 }}>[{log.time}]</span>
                {log.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
