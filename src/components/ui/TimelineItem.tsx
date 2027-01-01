import { BookOpen, CheckCircle2, GraduationCap, School } from 'lucide-react';
import type { EducationEntry } from '../../data/timelineData';

const icons = {
  'grade-10': BookOpen,
  'grade-12': School,
  btech: GraduationCap,
};

interface TimelineItemProps {
  item: EducationEntry;
  hasNext: boolean;
}

const route = 'M0 100 H25 C48 100 52 0 75 0 H100';

export default function TimelineItem({ item, hasNext }: TimelineItemProps) {
  const Icon = icons[item.id];

  return (
    <li className="education-stop">
      {hasNext && (
        <div className="education-road" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
            <defs>
              <linearGradient id={`road-${item.id}`}>
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--next)" />
              </linearGradient>
              <clipPath id={`progress-${item.id}`}>
                <rect
                  className="education-progress"
                  y="-25"
                  width="100"
                  height="150"
                />
              </clipPath>
            </defs>
            <path
              d={route}
              stroke="#dbe2ed"
              strokeWidth="14"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={route}
              clipPath={`url(#progress-${item.id})`}
              stroke={`url(#road-${item.id})`}
              strokeWidth="14"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={route}
              stroke="white"
              strokeWidth="2"
              strokeDasharray="8 8"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      )}
      <div className="education-marker" aria-hidden="true">
        <div className="education-pin">
          <Icon strokeWidth={1.8} />
        </div>
      </div>
      <div className="education-details">
        <p className="education-period">{item.period}</p>
        <h3>{item.title}</h3>
        <p className="text-slate-600">{item.institution}</p>
        <div className="education-result">
          <strong>{item.result}</strong>
          {'board' in item && <span>{item.board}</span>}
          {'status' in item && (
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <CheckCircle2 size={16} aria-hidden="true" />
              {item.status}
            </span>
          )}
        </div>
      </div>
    </li>
  );
}
