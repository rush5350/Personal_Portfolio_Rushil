import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { skillCategories } from '../data/resume';

function SkillBar({ skill, index }) {
  const { isDark } = useTheme();
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="group"
    >
      <div
        className="rounded-xl p-4 transition-all duration-300 hover:scale-[1.02]"
        style={{
          background: isDark ? 'rgba(15,23,42,0.5)' : 'rgba(241,245,249,0.8)',
          border: `1px solid ${isDark ? 'rgba(99,102,241,0.1)' : 'rgba(99,102,241,0.1)'}`,
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-base transition-transform duration-300 group-hover:scale-110"
              style={{
                background: `${skill.color}20`,
                color: skill.color,
              }}
            >
              <Icon />
            </div>
            <span
              className="text-sm font-semibold"
              style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
            >
              {skill.name}
            </span>
          </div>
          <span
            className="text-xs font-bold"
            style={{ color: skill.color }}
          >
            {skill.level}%
          </span>
        </div>

        {/* Progress bar */}
        <div
          className="h-2 rounded-full overflow-hidden"
          style={{ background: isDark ? 'rgba(30,41,59,0.8)' : 'rgba(226,232,240,0.8)' }}
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${skill.color}, ${skill.color}99)`,
              boxShadow: `0 0 12px ${skill.color}40`,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { isDark } = useTheme();

  return (
    <section id="skills" className="py-24 px-4">
      {/* Background decoration */}
      <div
        className="blob"
        style={{
          width: '350px', height: '350px',
          background: 'linear-gradient(135deg, #a855f7, #6366f1)',
          top: '20%', right: '-8%',
          animationDelay: '3s',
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
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p
            className="max-w-lg mx-auto"
            style={{ color: isDark ? '#64748b' : '#94a3b8' }}
          >
            Technologies and tools I work with
          </p>
          <div
            className="w-20 h-1 mx-auto rounded-full mt-4"
            style={{ background: 'linear-gradient(90deg, #6366f1, #0ea5e9)' }}
          />
        </motion.div>

        {/* Skill categories */}
        <div className="space-y-12">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1, duration: 0.5 }}
            >
              <h3
                className="text-lg font-bold mb-5 flex items-center gap-3"
                style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
              >
                <div
                  className="w-1.5 h-6 rounded-full"
                  style={{ background: 'linear-gradient(180deg, #6366f1, #0ea5e9)' }}
                />
                {category.title}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {category.skills.map((skill, i) => (
                  <SkillBar key={skill.name} skill={skill} index={i} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
