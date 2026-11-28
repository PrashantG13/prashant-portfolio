import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, MessageCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterXIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: 'from-cyan-500 to-blue-500',
    border: 'border-cyan-500/30',
    hoverText: 'hover:text-cyan-400',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/prashant-gaurav',
    href: personalInfo.linkedin,
    color: 'from-blue-600 to-blue-400',
    border: 'border-blue-500/30',
    hoverText: 'hover:text-blue-400',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/prashant-gaurav',
    href: personalInfo.github,
    color: 'from-gray-400 to-gray-200',
    border: 'border-gray-500/30',
    hoverText: 'hover:text-white',
  },
  {
    icon: TwitterXIcon,
    label: 'Twitter',
    value: '@prashant_gaurav',
    href: personalInfo.twitter,
    color: 'from-sky-500 to-sky-300',
    border: 'border-sky-500/30',
    hoverText: 'hover:text-sky-400',
  },
];

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'success' | 'error'
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Your Name *</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="John Doe"
            className={`w-full px-4 py-3 rounded-xl glass border text-white placeholder-gray-600 text-sm outline-none transition-all duration-200 focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 ${
              errors.name ? 'border-red-500/50' : 'border-white/10'
            }`}
          />
          {errors.name && (
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
              <AlertCircle size={10} /> {errors.name}
            </p>
          )}
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Email Address *</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className={`w-full px-4 py-3 rounded-xl glass border text-white placeholder-gray-600 text-sm outline-none transition-all duration-200 focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 ${
              errors.email ? 'border-red-500/50' : 'border-white/10'
            }`}
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
              <AlertCircle size={10} /> {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-400 mb-1.5">Subject</label>
        <input
          type="text"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          placeholder="Internship opportunity / Project collaboration"
          className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder-gray-600 text-sm outline-none transition-all duration-200 focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-400 mb-1.5">Message *</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          placeholder="Hi Prashant, I'd love to connect about..."
          className={`w-full px-4 py-3 rounded-xl glass border text-white placeholder-gray-600 text-sm outline-none transition-all duration-200 focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 resize-none ${
            errors.message ? 'border-red-500/50' : 'border-white/10'
          }`}
        />
        {errors.message && (
          <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
            <AlertCircle size={10} /> {errors.message}
          </p>
        )}
      </div>

      {/* Status feedback */}
      {status === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-green-400 text-sm bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3"
        >
          <CheckCircle size={16} />
          Message sent! I&apos;ll get back to you soon.
        </motion.div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full flex items-center justify-center gap-2 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={16} />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}

export default function Contact() {
  const [ref, inView] = useInView();

  return (
    <section id="contact" className="relative py-24 px-4">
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
            <MessageCircle size={14} />
            Contact
          </span>
          <h2 className="section-title gradient-text">
            Get In Touch
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Open to internships, collaborations, and conversations about data science and technology.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-bold text-white mb-3">Let&apos;s Connect</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Whether you have an internship opportunity, a project idea, or just want to talk about
                data science and AI — I&apos;d love to hear from you! Feel free to reach out through
                any of the channels below.
              </p>
            </div>

            <div className="glass rounded-2xl p-5 border border-white/5">
              <div className="flex items-center gap-2 mb-1 text-gray-400 text-sm">
                <MapPin size={14} className="text-cyan-400" />
                <span>{personalInfo.location}</span>
              </div>
              <p className="text-gray-500 text-xs pl-5">Available for remote internships and collaborations</p>
            </div>

            {/* Contact links */}
            <div className="space-y-3">
              {contactLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`flex items-center gap-4 glass rounded-xl p-4 border ${link.border} ${link.hoverText} hover:scale-[1.02] transition-all duration-200 group`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center flex-shrink-0`}>
                    <link.icon size={18} className="text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 mb-0.5">{link.label}</p>
                    <p className="text-sm font-medium text-gray-300 group-hover:text-current transition-colors truncate">
                      {link.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass rounded-2xl p-6 md:p-8 border border-white/5"
          >
            <h3 className="text-lg font-bold text-white mb-6">Send a Message</h3>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
