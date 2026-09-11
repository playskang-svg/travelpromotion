import React from 'react';
import { HelpCircle } from 'lucide-react';
import { FaqItem } from '../data/seo';

interface FaqSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  items: FaqItem[];
  id: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  eyebrow,
  title,
  description,
  items,
  id,
}) => (
  <section className="faq-section" id={id} aria-labelledby={`${id}-heading`}>
    <div className="container faq-layout">
      <div className="faq-intro">
        <span className="directory-section-kicker">{eyebrow}</span>
        <h2 id={`${id}-heading`}>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="faq-list">
        {items.map((item, index) => (
          <details className="faq-item" key={item.question} open={index === 0}>
            <summary>
              <span><HelpCircle size={18} /> {item.question}</span>
              <span className="faq-toggle" aria-hidden="true">+</span>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
