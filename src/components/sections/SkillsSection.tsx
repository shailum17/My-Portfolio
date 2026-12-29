import { motion } from 'framer-motion';
import { skills } from '../../data/skillsData';

const rows = [
  { direction: 'marquee-left', border: 'hover:border-indigo-300' },
  { direction: 'marquee-right', border: 'hover:border-purple-300' },
  { direction: 'marquee-left', border: 'hover:border-blue-300' },
];
const skillsPerRow = Math.ceil(skills.length / rows.length);

export default function SkillsSection() {
  return (
    <section className="relative bg-white overflow-hidden" id="skills">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #6366f1 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, #8b5cf6 0%, transparent 50%)`,
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Skills & Technologies
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Technologies and tools I work with
            </p>
          </motion.div>

          <div className="space-y-6">
            {rows.map(({ direction, border }, rowIndex) => {
              const start = rowIndex * skillsPerRow;
              const row = skills.slice(start, start + skillsPerRow);

              return (
                <div className="marquee-container" key={rowIndex}>
                  <div className={`marquee-content ${direction}`}>
                    {[...row, ...row].map(({ name, logo }, index) => (
                      <div
                        key={`${name}-${index}`}
                        className={`marquee-item flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-lg p-1.5 md:p-2 border border-gray-200 bg-gray-50 hover:bg-gray-100 hover:shadow-lg ${border}`}
                        title={name}
                        aria-hidden={index >= row.length}
                      >
                        <img
                          src={logo}
                          alt={name}
                          className="w-full h-full object-contain"
                          draggable={false}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
