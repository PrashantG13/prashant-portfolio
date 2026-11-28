import { motion } from 'framer-motion';
import { Mail, ArrowDown, Download, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterXIcon } from './SocialIcons';
import { personalInfo, stats } from '../data/portfolioData';
import { useTypingEffect } from '../hooks/useTypingEffect';
import heroImg from '../assets/hero.png';

const socialLinks = [
  { icon: GithubIcon, href: personalInfo.github, label: 'GitHub', color: 'hover:text-white hover:border-white/40' },
  { icon: LinkedinIcon, href: personalInfo.linkedin, label: 'LinkedIn', color: 'hover:text-blue-400 hover:border-blue-400/40' },
  { icon: TwitterXIcon, href: personalInfo.twitter, label: 'Twitter', color: 'hover:text-sky-400 hover:border-sky-400/40' },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email', color: 'hover:text-cyan-400 hover:border-cyan-400/40' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Hero() {
  const typedText = useTypingEffect(personalInfo.typingTexts);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-20"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-5xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/30 text-cyan-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Open to Internships & Opportunities
          </span>
        </motion.div>

        {/* Avatar */}
        <motion.div variants={itemVariants} className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-500">
              <div className="w-full h-full rounded-full bg-[#020818] flex items-center justify-center overflow-hidden">
                <img
                  src={heroImg}
                  alt="Prashant Gaurav"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
            {/* Floating ring */}
            <div className="absolute -inset-3 rounded-full border border-blue-500/20 animate-pulse-slow" />
            <div className="absolute -inset-6 rounded-full border border-cyan-500/10 animate-pulse-slow" style={{ animationDelay: '1s' }} />
            {/* Status dot */}
            <div className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-green-400 border-2 border-[#020818] flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
            </div>
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p variants={itemVariants} className="text-blue-400 font-mono text-base md:text-lg mb-2">
          👋 Hello, I&apos;m
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl font-black mb-4 tracking-tight"
        >
          <span className="gradient-text text-shadow">{personalInfo.name}</span>
        </motion.h1>

        {/* Typing text */}
        <motion.div
          variants={itemVariants}
          className="h-10 md:h-12 flex items-center justify-center mb-6"
        >
          <span className="text-xl md:text-2xl font-semibold text-gray-300">
            {typedText}
            <span className="typing-cursor" />
          </span>
        </motion.div>

        {/* Short bio */}
        <motion.p
          variants={itemVariants}
          className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-3 leading-relaxed"
        >
          {personalInfo.shortBio}
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="text-gray-500 text-sm md:text-base max-w-xl mx-auto mb-10"
        >
          📍 {personalInfo.university} &bull; {personalInfo.semester}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <a
            href={personalInfo.resumeUrl}
            download
            className="btn-primary flex items-center gap-2 text-base w-full sm:w-auto justify-center"
          >
            <Download size={18} />
            Download Resume
          </a>
          <button
            onClick={scrollToAbout}
            className="btn-secondary flex items-center gap-2 text-base w-full sm:w-auto justify-center"
          >
            <ExternalLink size={18} />
            View My Work
          </button>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-4 mb-16"
        >
          {socialLinks.map(({ icon: Icon, href, label, color }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={`w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-gray-500 transition-all duration-300 ${color} hover:scale-110 hover:-translate-y-1`}
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-4 text-center border border-white/5 hover:border-blue-500/30 transition-all duration-300">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-cyan-400 transition-colors duration-300"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
