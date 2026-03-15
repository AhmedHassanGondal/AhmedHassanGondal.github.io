import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills } from '../data'

const Skills = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-28 bg-[#030712]">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            What I Work With
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Tech Stack</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 hover:border-white/[0.14] transition-all duration-300"
            >
              {/* Category label */}
              <h3
                className={`text-xs font-bold bg-gradient-to-r ${group.color} bg-clip-text text-transparent tracking-[0.15em] uppercase mb-5`}
              >
                {group.category}
              </h3>

              <div className="space-y-4">
                {group.items.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: gi * 0.1 + si * 0.06 + 0.25 }}
                  >
                    <div className="flex justify-between mb-1.5">
                      <span className="text-gray-300 text-xs font-medium">{skill.name}</span>
                      <span className="text-gray-600 text-xs">{skill.level}%</span>
                    </div>
                    <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{
                          duration: 1.1,
                          delay: gi * 0.1 + si * 0.06 + 0.45,
                          ease: 'easeOut',
                        }}
                        className={`h-full rounded-full bg-gradient-to-r ${group.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra tech tags row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex flex-wrap gap-2"
        >
          {[
            'Natural Language Processing',
            'Feature Engineering',
            'Statistical Modeling',
            'Data Visualization',
            'Neural Networks',
            'Transfer Learning',
            'MLOps (Learning)',
            'AWS / GCP (Learning)',
          ].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs text-gray-500 bg-white/[0.03] border border-white/[0.06] rounded-full hover:border-indigo-500/25 hover:text-gray-400 transition-all duration-200 cursor-default"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
