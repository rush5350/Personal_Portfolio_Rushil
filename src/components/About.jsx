import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { personalInfo, education } from '../data/resume';

export default function About() {
  const { isDark } = useTheme();

  return (
    <section id="about" className="py-24 px-4">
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
            About <span className="gradient-text">Me</span>
          </h2>
          <div
            className="w-20 h-1 mx-auto rounded-full"
            style={{ background: 'linear-gradient(90deg, #6366f1, #0ea5e9)' }}
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="rounded-2xl p-8 glass"
            >
              {/* Avatar circle */}
              <div className="flex justify-center mb-6">
                <div
                  className="w-32 h-32 rounded-full flex items-center justify-center text-5xl font-bold text-white"
                  style={{
                    background: 'linear-gradient(135deg, #6366f1, #0ea5e9)',
                    boxShadow: '0 0 40px rgba(99,102,241,0.3)',
                  }}
                >
                  RS
                </div>
              </div>

              <h3
                className="text-2xl font-bold text-center mb-2"
                style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
              >
                {personalInfo.name}
              </h3>
              <p
                className="text-center mb-6 font-medium"
                style={{ color: isDark ? '#818cf8' : '#4f46e5' }}
              >
                {personalInfo.tagline}
              </p>
              <p
                className="text-center leading-relaxed"
                style={{ color: isDark ? '#94a3b8' : '#64748b' }}
              >
                {personalInfo.objective}
              </p>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { label: 'Projects', value: '3+' },
                  { label: 'Certifications', value: '4+' },
                  { label: 'Skills', value: '15+' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div
                      className="text-2xl font-bold gradient-text"
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-xs mt-1"
                      style={{ color: isDark ? '#64748b' : '#94a3b8' }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.1)',
                  color: isDark ? '#818cf8' : '#4f46e5',
                }}
              >
                <FaGraduationCap size={18} />
              </div>
              <h3
                className="text-xl font-bold"
                style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
              >
                Education
              </h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="relative pl-8"
                >
                  {/* Timeline line */}
                  {i < education.length - 1 && (
                    <div
                      className="absolute left-[13px] top-10 w-0.5 h-full"
                      style={{
                        background: isDark
                          ? 'linear-gradient(180deg, rgba(99,102,241,0.4), transparent)'
                          : 'linear-gradient(180deg, rgba(99,102,241,0.3), transparent)',
                      }}
                    />
                  )}

                  {/* Dot */}
                  <div
                    className="absolute left-0 top-2 w-7 h-7 rounded-full flex items-center justify-center text-sm"
                    style={{
                      background: isDark ? 'rgba(99,102,241,0.2)' : 'rgba(99,102,241,0.1)',
                      border: `2px solid ${isDark ? '#6366f1' : '#4f46e5'}`,
                    }}
                  >
                    {edu.icon}
                  </div>

                  <div className="glass rounded-xl p-5">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                      <h4
                        className="font-semibold"
                        style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
                      >
                        {edu.degree}
                      </h4>
                      <span
                        className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{
                          background: isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.1)',
                          color: isDark ? '#a5b4fc' : '#4f46e5',
                        }}
                      >
                        {edu.year}
                      </span>
                    </div>
                    <p
                      className="text-sm"
                      style={{ color: isDark ? '#94a3b8' : '#64748b' }}
                    >
                      {edu.institution}
                    </p>
                    <p
                      className="text-sm mt-1 font-medium"
                      style={{ color: isDark ? '#818cf8' : '#4f46e5' }}
                    >
                      {edu.score}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
