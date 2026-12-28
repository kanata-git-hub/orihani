import React from 'react';
import { ChevronDown } from 'lucide-react';

const primaryCare = [
  { id: 'clinic-digestion', title: '소화불량', description: '오리속편탕' },
  { id: 'clinic-fatigue', title: '만성 피로', description: '오리원기탕' },
  { id: 'clinic-pain', title: '만성통증', description: '도침·추나' },
];

export default function PrimaryCareSection({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <nav className="primary-care-options" aria-label="주요 진료 안내">
      {primaryCare.map(({ id, title, description }) => (
        <button key={id} type="button" onClick={() => onSelect(id)} aria-label={`${title} 진료 안내 보기, ${description}`}>
          <strong>{title}</strong>
          <span>{description}</span>
          <ChevronDown aria-hidden="true" />
        </button>
      ))}
    </nav>
  );
}
