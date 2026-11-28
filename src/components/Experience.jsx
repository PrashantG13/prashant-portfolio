import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { experience } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

function ExperienceCard({ exp, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative pl-16 md:pl-20"
    >
      {/* Timeline dot */}
      <div
        className={`absolute left-3 md:left-5 top-6 w-7 h-7 rounded-full bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-lg z-10`}
      >
        <span className="text-sm">{exp.icon}</span>
      </div>

      {/* Card */}
      <div className={`glass rounded-2xl p-6 border border-white/5 hover:border-white/20 transition-all duration-300 relative overflow-hidden`}>
        {/* Gradient top bar */}
        <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${exp.color}`} />

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-mono text-gray-500 mb-1 block uppercase tracking-wide">{exp.type}</span>
            <h3 className="text-lg font-bold text-white mb-1">{exp.title}</h3>
            <p className={`font-semibold text-sm bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
              {exp.organization}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500 flex-shrink-0">
            <Calendar size={12} />
            <span>{exp.period}</span>
          </div>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mb-5">
          {exp.description}
        </p>

        {/* Highlights */}
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-3">Key Highlights</p>
          <ul className="space-y-2">
            {exp.highlights.map((highlight, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.2 + i * 0.1 }}
                className="flex items-start gap-3 text-sm text-gray-400"
              >
                <ChevronRight size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                {highlight}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView();

  return (
    <section id="experience" className="relative py-24 px-4 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-indigo-500/30 text-indigo-400 text-sm font-medium mb-4">
            <Briefcase size={14} />
            Experience & Activities
          </span>
          <h2 className="section-title gradient-text">
            Beyond the Classroom
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Industrial visits, entrepreneurship events, and extracurricular activities that shaped my professional outlook.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 opacity-40" />

          <div className="space-y-10">
            {experience.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} inView={inView} />
            ))}
          </div>
        </div>

        {/* Open to opportunities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 glass rounded-2xl p-8 border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 text-center"
        >
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="text-xl font-bold text-white mb-2">Looking for Opportunities</h3>
          <p className="text-gray-400 text-sm max-w-lg mx-auto mb-6">
            Currently seeking internships and collaborative projects in Data Science, Machine Learning,
            and Full Stack Development. Open to remote or on-site opportunities.
          </p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-primary inline-flex items-center gap-2 text-sm"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
