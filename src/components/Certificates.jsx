import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { certifications } from '../data/resume';

export default function Certificates() {
  const { isDark } = useTheme();

  return (
    <section id="certifications" className="py-24 px-4">
      <div
        className="blob"
        style={{
          width: '300px', height: '300px',
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          bottom: '10%', left: '-5%',
          animationDelay: '4s',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p
            className="max-w-lg mx-auto"
            style={{ color: isDark ? '#64748b' : '#94a3b8' }}
          >
            Professional certifications and courses completed
          </p>
          <div
            className="w-20 h-1 mx-auto rounded-full mt-4"
            style={{ background: 'linear-gradient(90deg, #6366f1, #0ea5e9)' }}
          />
        </motion.div>

        {/* Certificates grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group"
            >
              <div
                className="rounded-2xl p-6 text-center transition-all duration-500 hover:scale-[1.04] h-full flex flex-col items-center"
                style={{
                  background: isDark ? 'rgba(15,23,42,0.6)' : 'rgba(255,255,255,0.8)',
                  border: `1px solid ${isDark ? 'rgba(99,102,241,0.12)' : 'rgba(99,102,241,0.15)'}`,
                  boxShadow: isDark ? 'none' : '0 4px 20px rgba(0,0,0,0.05)',
                }}
              >
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                  style={{
                    background: `${cert.color}15`,
                    border: `1px solid ${cert.color}30`,
                  }}
                >
                  {cert.icon}
                </div>

                <h4
                  className="font-bold text-sm mb-2"
                  style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
                >
                  {cert.title}
                </h4>

                <div className="flex items-center gap-1.5 mt-auto">
                  <FaCertificate size={10} style={{ color: cert.color }} />
                  <span
                    className="text-xs"
                    style={{ color: isDark ? '#64748b' : '#94a3b8' }}
                  >
                    {cert.issuer}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
