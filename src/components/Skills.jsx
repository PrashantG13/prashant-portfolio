import { motion } from 'framer-motion';
import { Zap, Code, Database, Brain } from 'lucide-react';
import { skills } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

const categories = [
  {
    id: 'languages',
    label: 'Programming Languages',
    icon: Code,
    color: 'from-blue-500 to-cyan-500',
    borderColor: 'border-blue-500/30',
    iconColor: 'text-blue-400',
    data: skills.languages,
  },
  {
    id: 'web',
    label: 'Web Technologies',
    icon: Zap,
    color: 'from-purple-500 to-pink-500',
    borderColor: 'border-purple-500/30',
    iconColor: 'text-purple-400',
    data: skills.web,
  },
  {
    id: 'dataScience',
    label: 'Data Science',
    icon: Brain,
    color: 'from-cyan-500 to-teal-500',
    borderColor: 'border-cyan-500/30',
    iconColor: 'text-cyan-400',
    data: skills.dataScience,
  },
  {
    id: 'tools',
    label: 'Tools & Libraries',
    icon: Database,
    color: 'from-orange-500 to-yellow-500',
    borderColor: 'border-orange-500/30',
    iconColor: 'text-orange-400',
    data: skills.tools,
  },
];

function SkillBar({ name, level, icon, color, inView, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{icon}</span>
          <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-200">
            {name}
          </span>
        </div>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.5 }}
          className="text-xs font-mono text-gray-500"
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${color} relative`}
        >
          {/* Shimmer */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-gradient-x rounded-full" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function SkillCategory({ category, inView }) {
  const { label, icon: Icon, color, borderColor, iconColor, data } = category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`glass rounded-2xl p-6 border ${borderColor} hover:border-opacity-60 transition-all duration-300`}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}>
          <Icon size={18} className="text-white" />
        </div>
        <h3 className="font-bold text-white">{label}</h3>
      </div>
      <div className="space-y-5">
        {data.map((skill, i) => (
          <SkillBar
            key={skill.name}
            {...skill}
            color={color}
            inView={inView}
            delay={i * 0.1}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView();

  // Circular skill badges
  const allSkills = [
    ...skills.languages,
    ...skills.web,
    ...skills.dataScience,
    ...skills.tools,
  ];

  return (
    <section id="skills" className="relative py-24 px-4 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-4">
            <Zap size={14} />
            Technical Skills
          </span>
          <h2 className="section-title gradient-text">
            My Skill Set
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A broad stack from data pipelines and ML models to full-stack web development.
          </p>
        </motion.div>

        {/* Skill grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {categories.map((cat) => (
            <SkillCategory key={cat.id} category={cat} inView={inView} />
          ))}
        </div>

        {/* Skill badges cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass rounded-2xl p-8 border border-white/5 text-center"
        >
          <h3 className="text-lg font-bold text-white mb-6">All Technologies at a Glance</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {allSkills.map((skill, i) => (
              <motion.span
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.03, duration: 0.3 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium glass border border-white/10 text-gray-300 hover:border-blue-500/40 hover:text-blue-400 cursor-default transition-all duration-200 hover:scale-110"
              >
                <span>{skill.icon}</span>
                {skill.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
