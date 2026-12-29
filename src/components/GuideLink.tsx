import React from 'react';
import { ChevronRight } from 'lucide-react';
import { NAV_LINKS } from '../constants/data';

export default function GuideLink({ id }: { id: string }) {
  const item = NAV_LINKS.find(link => link.id === 'clinic-' + id);
  return (
    <a className="care-more" href={`/clinic/${id}/`} aria-label={`${item?.label} 자세히 보기`}>
      자세히 보기 <ChevronRight aria-hidden="true" size={18} />
    </a>
  );
}
