import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { projects } from '../data/resume';

function ProjectCard({ project, index }) {
  const { isDark } = useTheme();

  const gradientColors = {
    'from-blue-500 to-cyan-400': ['#3b82f6', '#22d3ee'],
    'from-purple-500 to-pink-400': ['#a855f7', '#f472b6'],
    'from-emerald-500 to-teal-400': ['#10b981', '#2dd4bf'],
  };

  const [fromColor, toColor] = gradientColors[project.gradient] || ['#6366f1', '#0ea5e9'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      className="group"
    >
      <div
        className="rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] h-full flex flex-col"
        style={{
          background: isDark ? 'rgba(15,23,42,0.6)' : 'rgba(255,255,255,0.8)',
          border: `1px solid ${isDark ? 'rgba(99,102,241,0.12)' : 'rgba(99,102,241,0.15)'}`,
          boxShadow: isDark ? 'none' : '0 4px 20px rgba(0,0,0,0.05)',
        }}
      >
        {/* Gradient header */}
        <div
          className="h-44 flex items-center justify-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${fromColor}, ${toColor})`,
          }}
        >
          {/* Pattern overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, white 1px, transparent 1px),
                radial-gradient(circle at 75% 75%, white 1px, transparent 1px)`,
              backgroundSize: '30px 30px',
            }}
          />
          <span className="text-6xl relative z-10 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12">
            {project.emoji}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3
            className="text-xl font-bold mb-3"
            style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
          >
            {project.title}
          </h3>
          <p
            className="text-sm leading-relaxed mb-5 flex-1"
            style={{ color: isDark ? '#94a3b8' : '#64748b' }}
          >
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1 rounded-full font-medium"
                style={{
                  background: isDark ? 'rgba(99,102,241,0.1)' : 'rgba(99,102,241,0.08)',
                  color: isDark ? '#a5b4fc' : '#4f46e5',
                  border: `1px solid ${isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.12)'}`,
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105"
                style={{
                  background: isDark ? 'rgba(99,102,241,0.1)' : 'rgba(99,102,241,0.08)',
                  color: isDark ? '#a5b4fc' : '#4f46e5',
                  border: `1px solid ${isDark ? 'rgba(99,102,241,0.2)' : 'rgba(99,102,241,0.15)'}`,
                }}
              >
                <FaGithub /> Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg text-white transition-all duration-300 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${fromColor}, ${toColor})`,
                }}
              >
                <FaExternalLinkAlt size={12} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { isDark } = useTheme();

  return (
    <section id="projects" className="py-24 px-4">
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
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p
            className="max-w-lg mx-auto"
            style={{ color: isDark ? '#64748b' : '#94a3b8' }}
          >
            Some of the projects I've built and contributed to
          </p>
          <div
            className="w-20 h-1 mx-auto rounded-full mt-4"
            style={{ background: 'linear-gradient(90deg, #6366f1, #0ea5e9)' }}
          />
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
