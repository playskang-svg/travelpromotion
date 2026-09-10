import React, { useState, useEffect } from 'react';
import { X, Sparkles, Check } from 'lucide-react';
import { ReservationPayload } from '../types';

interface ReservationModalProps {
  isOpen: boolean;
  dealTitle: string;
  onClose: () => void;
  onSubmit: (payload: ReservationPayload) => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  dealTitle,
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsSuccess(false);
      setName('');
      setContact('');
      setNotes('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;

    onSubmit({
      dealTitle: dealTitle || '특가 얼리버드 알림',
      name,
      contact,
      notes,
    });

    setIsSuccess(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? 'active' : ''}`}
      id="reserve-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-hidden={!isOpen}
    >
      <div className="modal-dialog glass-card">
        {/* Mobile Swipe Handle Indicator */}
        <div className="sheet-handle-bar" />

        <button
          className="modal-close"
          id="btn-modal-close"
          onClick={onClose}
          aria-label="닫기"
        >
          <X size={18} />
        </button>

        <div className="modal-body">
          <span className="badge-modal">
            <Sparkles size={11} style={{ display: 'inline', marginRight: 4 }} />
            HOT DEAL PROMOTION
          </span>

          <h3 id="modal-deal-title">
            {dealTitle ? `[${dealTitle}] 특가 바우처 신청` : '전 세계 특가 얼리버드 알림 신청'}
          </h3>

          <p className="modal-desc">
            한정 수량 특가 프로모션 예약 코드와 상세 일정표를 카카오톡 또는 이메일로 즉시 발송해 드립니다.
          </p>

          {!isSuccess ? (
            <form id="form-reserve" className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="user-name">예약자 성함</label>
                <input
                  type="text"
                  id="user-name"
                  required
                  placeholder="예: 홍길동"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="user-contact">휴대폰 번호 또는 이메일</label>
                <input
                  type="text"
                  id="user-contact"
                  required
                  placeholder="예: 010-1234-5678 또는 travel@example.com"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="user-notes">요청 사항 (선택)</label>
                <textarea
                  id="user-notes"
                  rows={2}
                  placeholder="희망 출발 일정, 성인/아동 인원수 등"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn-submit-reserve"
                id="btn-submit-action"
              >
                특가 프로모션 바우처 받기
              </button>
            </form>
          ) : (
            <div className="reserve-success">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 4 }}>
                <Check size={18} />
                <strong>신청이 성공적으로 접수되었습니다!</strong>
              </div>
              <span>등록하신 연락처로 시크릿 할인 바우처 코드를 전송했습니다.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
