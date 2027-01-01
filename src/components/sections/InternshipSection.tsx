import { ArrowUpRight, Briefcase, MapPin, Plus, X } from 'lucide-react';
import { useRef } from 'react';
import { internships, type Internship } from '../../data/experienceData';
import useScrollTimeline from '../../hooks/useScrollTimeline';
import '../../styles/internships.css';

function InternshipStop({
  item,
  number,
}: {
  item: Internship;
  number: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `internship-${item.id}`;

  return (
    <li className="internship-stop">
      <div className="internship-bend" aria-hidden="true">
        <span className="internship-arc" />
        <span className="internship-logo">
          {item.image && <img src={item.image} alt="" />}
        </span>
        <span className="internship-number">
          {String(number).padStart(2, '0')}
        </span>
      </div>

      <div className="internship-caption">
        <p className="internship-period">{item.period}</p>
        <h3>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            {item.shortName ?? item.company}
            <span className="sr-only"> role details</span>
            <Plus aria-hidden="true" size={16} strokeWidth={2.5} />
          </button>
        </h3>
        <p className="text-sm leading-5 text-slate-600">{item.title}</p>
      </div>

      <dialog
        ref={dialog}
        className="internship-detail"
        aria-labelledby={titleId}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="p-6 sm:p-8">
          <button
            type="button"
            className="absolute top-3 right-3 grid h-11 w-11 place-items-center rounded-full text-slate-600 hover:bg-slate-100"
            aria-label="Close role details"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden="true" size={20} />
          </button>
          <p className="internship-period mr-8">{item.period}</p>
          <h4 id={titleId} className="mt-3 text-2xl font-bold text-dark">
            {item.title}
          </h4>
          <p className="mt-1 font-medium text-slate-700">{item.company}</p>
          <div className="mt-4 grid grid-cols-[auto_1fr] gap-2 text-sm text-slate-600">
            <Briefcase className="mt-0.5" size={16} aria-hidden="true" />
            <p>
              {item.type}
              {item.duration && ` · ${item.duration}`}
            </p>
            <MapPin className="mt-0.5" size={16} aria-hidden="true" />
            <p>{item.location}</p>
          </div>
          {item.skills && (
            <ul aria-label="Skills" className="mt-6 flex flex-wrap gap-2">
              {item.skills.map(skill => (
                <li
                  key={skill}
                  className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm text-slate-700"
                >
                  {skill}
                </li>
              ))}
            </ul>
          )}
          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 font-semibold hover:underline"
            >
              View work <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </dialog>
    </li>
  );
}

export default function InternshipSection() {
  const sectionRef = useScrollTimeline();

  return (
    <section
      ref={sectionRef}
      id="internships"
      aria-labelledby="internships-title"
      className="timeline-section bg-white"
    >
      <div className="timeline-stage py-16 sm:py-20">
        <h2
          id="internships-title"
          className="text-center text-[clamp(1.5rem,7.7vw,2.25rem)] font-extrabold text-dark"
        >
          Internship/Experience
        </h2>
        <ol className="internship-route">
          {internships.map((item, index) => (
            <InternshipStop key={item.id} item={item} number={index + 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
