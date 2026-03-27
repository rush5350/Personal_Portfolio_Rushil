import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/resume';

export default function Footer() {
  const { isDark } = useTheme();
  const year = new Date().getFullYear();

  const links = [
    { icon: FaGithub, href: personalInfo.github, label: 'GitHub' },
    { icon: FaLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, label: 'Email' },
  ];

  return (
    <footer
      className="py-8 px-4"
      style={{
        borderTop: `1px solid ${isDark ? 'rgba(99,102,241,0.1)' : 'rgba(99,102,241,0.15)'}`,
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p
          className="text-sm flex items-center gap-1.5"
          style={{ color: isDark ? '#64748b' : '#94a3b8' }}
        >
          © {year} Made with{' '}
          <FaHeart className="text-red-500 animate-pulse" size={12} />
          {' '}by{' '}
          <span className="gradient-text font-semibold">{personalInfo.name}</span>
        </p>

        {/* Social links */}
        <div className="flex items-center gap-3">
          {links.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{
                color: isDark ? '#64748b' : '#94a3b8',
              }}
              aria-label={label}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
