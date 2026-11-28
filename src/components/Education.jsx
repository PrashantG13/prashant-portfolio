import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';
import { education } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

export default function Education() {
  const [ref, inView] = useInView();

  return (
    <section id="education" className="relative py-24 px-4 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-green-500/30 text-green-400 text-sm font-medium mb-4">
            <GraduationCap size={14} />
            Education
          </span>
          <h2 className="section-title gradient-text">
            Academic Background
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Building a strong foundation in Computer Science and Data Science.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-500 to-purple-500 opacity-40" />

          <div className="space-y-10">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-3 md:left-5 top-6 w-7 h-7 rounded-full bg-gradient-to-br ${edu.color} flex items-center justify-center shadow-lg z-10`}
                >
                  <span className="text-sm">{edu.icon}</span>
                </div>

                {/* Card */}
                <div className={`glass rounded-2xl p-6 border border-white/5 hover:border-white/15 transition-all duration-300`}>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">{edu.degree}</h3>
                      <p className={`font-semibold text-sm bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 text-xs text-gray-500 sm:text-right flex-shrink-0">
                      <span className="flex items-center gap-1 sm:justify-end">
                        <Calendar size={12} />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1 sm:justify-end">
                        <MapPin size={12} />
                        {edu.location}
                      </span>
                      {edu.semester && (
                        <span className="text-cyan-400 font-medium">{edu.semester}</span>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {edu.description}
                  </p>

                  {/* Courses */}
                  {edu.courses && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen size={13} className="text-gray-500" />
                        <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Key Courses</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {edu.courses.map((course) => (
                          <span
                            key={course}
                            className="text-xs px-2.5 py-1 rounded-full glass border border-white/10 text-gray-400 hover:border-blue-500/30 hover:text-blue-400 transition-all duration-200"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* NIU highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 glass rounded-2xl p-8 border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4 shadow-lg glow-blue">
            <GraduationCap size={28} className="text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Noida International University</h3>
          <p className="text-gray-400 mb-6">
            A leading technical university in Greater Noida, UP, known for its strong engineering and
            technology programs. Prashant is in the 5th semester of his B.Tech CSE (Data Science) program.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Program", value: "B.Tech CSE" },
              { label: "Specialization", value: "Data Science" },
              { label: "Duration", value: "4 Years" },
              { label: "Current", value: "5th Sem" },
            ].map((item) => (
              <div key={item.label} className="glass rounded-xl p-3 border border-white/5">
                <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                <p className="font-bold text-white text-sm">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
