import { motion } from 'framer-motion';
import { User, GraduationCap, Target, Sparkles, MapPin, Calendar } from 'lucide-react';
import { personalInfo, techStack } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

const highlights = [
  {
    icon: GraduationCap,
    title: "5th Semester",
    desc: "B.Tech CSE (Data Science)",
    color: "text-blue-400",
    bg: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/30",
  },
  {
    icon: Target,
    title: "Data Science",
    desc: "Core Specialization",
    color: "text-purple-400",
    bg: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/30",
  },
  {
    icon: Sparkles,
    title: "ML & NLP",
    desc: "Active Research Interests",
    color: "text-cyan-400",
    bg: "from-cyan-500/20 to-teal-500/20",
    border: "border-cyan-500/30",
  },
  {
    icon: MapPin,
    title: "Noida, India",
    desc: "Greater Noida, UP",
    color: "text-pink-400",
    bg: "from-pink-500/20 to-orange-500/20",
    border: "border-pink-500/30",
  },
];

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-blue-500/30 text-blue-400 text-sm font-medium mb-4">
            <User size={14} />
            About Me
          </span>
          <h2 className="section-title gradient-text">
            Who I Am
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Passionate about transforming raw data into meaningful stories and intelligent systems.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-6 border border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <User size={18} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">My Story</h3>
              </div>
              <p className="text-gray-400 leading-relaxed mb-4">
                {personalInfo.bio}
              </p>
              <p className="text-gray-400 leading-relaxed">
                Currently pursuing my B.Tech in Computer Science Engineering with a specialization in
                Data Science at <span className="text-cyan-400 font-medium">Noida International University</span>,
                I am committed to mastering every layer of the data pipeline — from collection and
                cleaning, all the way to deploying intelligent models.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 border border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Target size={18} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Career Goals</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                My goal is to work as a <span className="text-purple-400 font-medium">Data Scientist or ML Engineer</span> at
                an organization where I can apply cutting-edge techniques to solve challenging real-world
                problems. I am equally passionate about Full Stack Development and enjoy building
                end-to-end data-driven applications.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 border border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                  <Calendar size={18} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Current Focus</h3>
              </div>
              <ul className="space-y-2">
                {[
                  "Deepening expertise in Machine Learning & NLP",
                  "Building full-stack data-driven web apps",
                  "Contributing to open-source projects",
                  "Preparing for data science internships",
                  "Exploring Deep Learning and Neural Networks",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-400 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Highlights + tech stack */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Highlight cards */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className={`glass rounded-2xl p-5 border ${h.border} bg-gradient-to-br ${h.bg} hover:scale-105 transition-transform duration-300`}
                >
                  <h.icon size={24} className={`${h.color} mb-3`} />
                  <p className="font-bold text-white text-sm">{h.title}</p>
                  <p className="text-gray-400 text-xs mt-1">{h.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* University info card */}
            <div className="glass rounded-2xl p-6 border border-white/5 bg-gradient-to-br from-blue-500/5 to-cyan-500/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <GraduationCap size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Noida International University</p>
                  <p className="text-gray-400 text-xs">Greater Noida, Uttar Pradesh</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="text-gray-500 text-xs">Program</p>
                  <p className="text-white font-medium text-xs mt-1">B.Tech CSE (Data Science)</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="text-gray-500 text-xs">Year</p>
                  <p className="text-white font-medium text-xs mt-1">2023 – 2027</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="text-gray-500 text-xs">Semester</p>
                  <p className="text-cyan-400 font-bold text-xs mt-1">5th Semester</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="text-gray-500 text-xs">Status</p>
                  <p className="text-green-400 font-medium text-xs mt-1">Currently Enrolled</p>
                </div>
              </div>
            </div>

            {/* Tech stack marquee */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <p className="text-gray-400 text-xs mb-3 font-mono">// Tech I work with</p>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-medium glass border border-white/10 text-gray-300 hover:border-cyan-500/40 hover:text-cyan-400 transition-all duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
