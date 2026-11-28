import { motion } from 'framer-motion';
import { Award, ExternalLink, Shield } from 'lucide-react';
import { certifications } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

function CertCard({ cert, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="glass rounded-2xl p-6 border border-white/5 hover:border-white/20 group transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
    >
      {/* Gradient accent top */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${cert.color}`} />

      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl flex-shrink-0 shadow-lg`}>
          {cert.icon}
        </div>

        <div className="flex-1 min-w-0">
          {/* Title + year */}
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-bold text-white text-sm md:text-base group-hover:text-cyan-400 transition-colors duration-200 leading-tight">
              {cert.title}
            </h3>
            <span className="text-xs text-gray-500 font-mono flex-shrink-0 mt-0.5">{cert.year}</span>
          </div>

          {/* Issuer */}
          <p className={`text-sm font-semibold mb-2 bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
            {cert.issuer}
          </p>

          {/* Description */}
          <p className="text-gray-400 text-xs leading-relaxed mb-3">
            {cert.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {cert.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-md glass border border-white/10 text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Credential link */}
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-cyan-400 transition-colors duration-200"
          >
            <ExternalLink size={12} />
            View Credential
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Certifications() {
  const [ref, inView] = useInView();

  return (
    <section id="certifications" className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-yellow-500/30 text-yellow-400 text-sm font-medium mb-4">
            <Award size={14} />
            Certifications & Achievements
          </span>
          <h2 className="section-title gradient-text">
            Credentials & Badges
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Industry-recognized certifications validating expertise in AI, ML, and Data Science.
          </p>
        </motion.div>

        {/* Featured certs */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {certifications.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} inView={inView} />
          ))}
        </div>

        {/* Achievement banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass rounded-2xl p-8 border border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 to-orange-500/5 text-center"
        >
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
              <Shield size={28} className="text-white" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Continuously Learning</h3>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Committed to staying current with the latest advancements in AI, Machine Learning, and
            Data Science through continuous upskilling and industry certifications.
          </p>
          <div className="flex justify-center gap-6 mt-6">
            {[
              { label: "Certifications", value: "4+", icon: "🏆" },
              { label: "Programs", value: "2", icon: "📋" },
              { label: "Hours Learned", value: "200+", icon: "⏱️" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <span className="text-2xl block mb-1">{stat.icon}</span>
                <span className="text-2xl font-bold gradient-text block">{stat.value}</span>
                <span className="text-xs text-gray-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
