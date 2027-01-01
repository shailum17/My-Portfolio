import education from '../../data/timelineData';
import useScrollTimeline from '../../hooks/useScrollTimeline';
import TimelineItem from '../ui/TimelineItem';
import '../../styles/education.css';

export default function ExperienceSection() {
  const sectionRef = useScrollTimeline();

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-labelledby="education-title"
      className="timeline-section bg-slate-50"
    >
      <div className="timeline-stage px-4 py-16 sm:py-20">
        <h2
          id="education-title"
          className="text-center text-4xl font-extrabold text-dark"
        >
          Education
        </h2>
        <ol className="education-timeline">
          {education.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              hasNext={index < education.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
