import React from 'react';
import { ChevronDown } from 'lucide-react';

const primaryCare = [
  { key: 'digestion', title: '소화불량', description: '오리속편탕' },
  { key: 'fatigue', title: '만성 피로', description: '오리원기탕' },
  { key: 'pain', title: '만성통증', description: '도침·추나' },
];

export default function PrimaryCareSection({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <nav className="primary-care-options" aria-label="주요 치료 안내">
      {primaryCare.map(({ key, title, description }) => (
        <button key={key} type="button" onClick={() => onSelect(`clinic-${key}`)} aria-label={`${title} 치료 안내 보기, ${description}`}>
          <strong>{title}</strong>
          <span className={`care-${key}`}>{description}</span>
          <ChevronDown aria-hidden="true" />
        </button>
      ))}
    </nav>
  );
}
