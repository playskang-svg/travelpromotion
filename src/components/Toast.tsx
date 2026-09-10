import React from 'react';
import { Sparkles, Heart, CheckCircle2 } from 'lucide-react';

export interface ToastMessage {
  id: string;
  text: string;
  type?: 'heart' | 'success' | 'info';
}

interface ToastProps {
  toasts: ToastMessage[];
}

export const Toast: React.FC<ToastProps> = ({ toasts }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast-item">
          {toast.type === 'heart' && <Heart size={16} fill="#ef4444" color="#ef4444" />}
          {toast.type === 'success' && <CheckCircle2 size={16} color="#34d399" />}
          {toast.type === 'info' && <Sparkles size={16} color="#fbbf24" />}
          <span>{toast.text}</span>
        </div>
      ))}
    </div>
  );
};
