import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
export function StudyRow({
  to,
  title,
  leading,
  detail,
  actions
}: {
  to: string;
  title: string;
  leading?: ReactNode;
  detail?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="study-row">
      <Link className="study-row-title" to={to}>
        {leading}
        <strong>{title}</strong>
        {detail && <small className="subtle">{detail}</small>}
        <ChevronRight aria-hidden size={16} />
      </Link>
      {actions && <div className="study-actions">{actions}</div>}
    </div>
  );
}
