import { motion } from 'framer-motion';
import { Mail, Heart, ArrowUp, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterXIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

const socialLinks = [
  { icon: GithubIcon, href: personalInfo.github, label: 'GitHub' },
  { icon: LinkedinIcon, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: TwitterXIcon, href: personalInfo.twitter, label: 'Twitter' },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
];

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/5 bg-gradient-to-t from-[#010510] to-transparent">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Code2 size={16} className="text-white" />
              </div>
              <span className="font-bold text-lg gradient-text">Prashant Gaurav</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              B.Tech CSE (Data Science) student at Noida International University.
              Passionate about building data-driven solutions and intelligent systems.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:border-white/30 transition-all duration-200 hover:scale-110"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-500 hover:text-cyan-400 text-sm transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Contact</h4>
            <div className="space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-gray-500 hover:text-cyan-400 text-sm transition-colors duration-200"
              >
                <Mail size={14} />
                {personalInfo.email}
              </a>
              <p className="flex items-center gap-2 text-gray-500 text-sm">
                <span>📍</span>
                {personalInfo.location}
              </p>
              <p className="flex items-center gap-2 text-gray-500 text-sm">
                <span>🎓</span>
                {personalInfo.university}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Prashant Gaurav. Built with{' '}
            <Heart size={10} className="inline text-red-500 mx-0.5" />
            using React &amp; Tailwind CSS.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
            aria-label="Scroll to top"
          >
            <ArrowUp size={15} className="text-white" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
