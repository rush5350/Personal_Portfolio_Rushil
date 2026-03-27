import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub,
  FaLinkedin, FaPaperPlane, FaDownload, FaCopy, FaCheck
} from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/resume';

export default function Contact() {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const contactDetails = [
    { icon: FaEnvelope, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: FaPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: FaMapMarkerAlt, label: 'Location', value: personalInfo.location, href: null },
  ];

  const socialLinks = [
    { icon: FaGithub, href: personalInfo.github, label: 'GitHub' },
    { icon: FaLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, label: 'Email' },
  ];

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p
            className="max-w-lg mx-auto"
            style={{ color: isDark ? '#64748b' : '#94a3b8' }}
          >
            I'm always open to new opportunities. Feel free to reach out!
          </p>
          <div
            className="w-20 h-1 mx-auto rounded-full mt-4"
            style={{ background: 'linear-gradient(90deg, #6366f1, #0ea5e9)' }}
          />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* Contact details */}
            {contactDetails.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="glass rounded-xl p-4 flex items-center gap-4 group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.1)',
                    color: isDark ? '#818cf8' : '#4f46e5',
                  }}
                >
                  <Icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-xs mb-0.5"
                    style={{ color: isDark ? '#64748b' : '#94a3b8' }}
                  >
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm font-medium truncate block transition-colors"
                      style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
                    >
                      {value}
                    </a>
                  ) : (
                    <p
                      className="text-sm font-medium truncate"
                      style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
                    >
                      {value}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => copyToClipboard(value, label)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                  style={{
                    background: isDark ? 'rgba(99,102,241,0.1)' : 'rgba(99,102,241,0.08)',
                    color: isDark ? '#94a3b8' : '#64748b',
                  }}
                  title={`Copy ${label}`}
                >
                  {copied === label ? <FaCheck size={12} className="text-emerald-400" /> : <FaCopy size={12} />}
                </button>
              </div>
            ))}

            {/* Social links */}
            <div className="pt-4">
              <p
                className="text-sm font-medium mb-4"
                style={{ color: isDark ? '#94a3b8' : '#64748b' }}
              >
                Connect with me
              </p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{
                      background: isDark ? 'rgba(99,102,241,0.1)' : 'rgba(99,102,241,0.08)',
                      color: isDark ? '#94a3b8' : '#64748b',
                      border: `1px solid ${isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.12)'}`,
                    }}
                    aria-label={label}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Download Resume */}
            <a
              href="#"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-white font-semibold text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg mt-4"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #0ea5e9)',
                boxShadow: '0 4px 20px rgba(99,102,241,0.3)',
              }}
            >
              <FaDownload size={14} />
              Download Resume
            </a>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    className="text-xs font-medium mb-2 block"
                    style={{ color: isDark ? '#94a3b8' : '#64748b' }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-indigo-500/30"
                    style={{
                      background: isDark ? 'rgba(15,23,42,0.6)' : 'rgba(241,245,249,0.8)',
                      color: isDark ? '#e2e8f0' : '#1e293b',
                      border: `1px solid ${isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.2)'}`,
                    }}
                  />
                </div>
                <div>
                  <label
                    className="text-xs font-medium mb-2 block"
                    style={{ color: isDark ? '#94a3b8' : '#64748b' }}
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-indigo-500/30"
                    style={{
                      background: isDark ? 'rgba(15,23,42,0.6)' : 'rgba(241,245,249,0.8)',
                      color: isDark ? '#e2e8f0' : '#1e293b',
                      border: `1px solid ${isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.2)'}`,
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  className="text-xs font-medium mb-2 block"
                  style={{ color: isDark ? '#94a3b8' : '#64748b' }}
                >
                  Your Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project or opportunity..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 resize-none focus:ring-2 focus:ring-indigo-500/30"
                  style={{
                    background: isDark ? 'rgba(15,23,42,0.6)' : 'rgba(241,245,249,0.8)',
                    color: isDark ? '#e2e8f0' : '#1e293b',
                    border: `1px solid ${isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.2)'}`,
                  }}
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-white font-semibold text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg cursor-pointer"
                style={{
                  background: submitted
                    ? 'linear-gradient(135deg, #10b981, #059669)'
                    : 'linear-gradient(135deg, #6366f1, #0ea5e9)',
                  boxShadow: '0 4px 20px rgba(99,102,241,0.25)',
                }}
              >
                {submitted ? (
                  <>
                    <FaCheck /> Message Sent!
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={14} /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
