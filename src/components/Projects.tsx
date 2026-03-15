import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiGithub, FiExternalLink, FiStar } from 'react-icons/fi'
import { projects, categoryStyle } from '../data'

const Projects = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-28 bg-[#030712] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/[0.04] to-transparent pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            What I've Built
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.09 }}
              className={`group relative flex flex-col rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
                project.featured
                  ? 'bg-white/[0.04] border-indigo-500/20 hover:border-indigo-400/40 hover:shadow-xl hover:shadow-indigo-500/[0.07]'
                  : 'bg-white/[0.025] border-white/[0.07] hover:border-white/[0.14] hover:bg-white/[0.04]'
              }`}
            >
              {/* Top shimmer for featured */}
              {project.featured && (
                <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />
              )}

              {/* Card header */}
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                    categoryStyle[project.category] ??
                    'bg-gray-500/10 text-gray-400 border-gray-500/20'
                  }`}
                >
                  {project.category}
                </span>
                <div className="flex items-center gap-2">
                  {project.featured && (
                    <span title="Featured project">
                      <FiStar size={13} className="text-yellow-500/70 fill-yellow-500/60" />
                    </span>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-600 hover:text-white transition-colors p-0.5"
                    aria-label="View on GitHub"
                  >
                    <FiGithub size={15} />
                  </a>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-white font-semibold text-base mb-3 group-hover:text-indigo-300 transition-colors leading-snug">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] px-2 py-0.5 bg-white/[0.04] text-gray-500 rounded border border-white/[0.06]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-gray-700 text-xs">{project.date}</span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors"
                >
                  View Code <FiExternalLink size={11} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/AhmedHassanGondal"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-white/[0.04]"
          >
            <FiGithub size={16} />
            View all repositories on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
