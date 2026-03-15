import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMapPin, FiMail, FiGithub, FiBook } from 'react-icons/fi'
import { personalInfo } from '../data'

const stats = [
  { value: '5+', label: 'Projects Built' },
  { value: '3+', label: 'ML Domains' },
  { value: '10+', label: 'Tech Stack' },
  { value: '2026', label: 'Graduating' },
]

const infoItems = [
  { Icon: FiMapPin, text: 'Islamabad, Pakistan' },
  { Icon: FiBook, text: 'BS Computer Science' },
  { Icon: FiMail, text: 'gondalahmed135@gmail.com' },
  { Icon: FiGithub, text: 'github.com/AhmedHassanGondal' },
]

const About = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 bg-[#030712] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/[0.04] to-transparent pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            Get to Know
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="space-y-5 text-gray-400 text-base sm:text-lg leading-relaxed mb-8">
              <p>
                I'm a Computer Science student with a deep passion for{' '}
                <span className="text-indigo-300 font-medium">
                  Data Science, Machine Learning, and AI
                </span>
                . I love turning raw, messy data into meaningful insights and building intelligent
                systems that solve real-world problems.
              </p>
              <p>
                My work spans multiple domains — from{' '}
                <span className="text-indigo-300 font-medium">
                  benchmarking DL models for robustness
                </span>{' '}
                under real-world degradations, to building{' '}
                <span className="text-indigo-300 font-medium">
                  multimodal image captioning systems
                </span>
                , to developing retail price intelligence pipelines.
              </p>
              <p>
                Currently exploring{' '}
                <span className="text-indigo-300 font-medium">
                  MLOps, cloud data services, and LLM fine-tuning
                </span>
                . Open to collaborate on data analysis, open-source ML, and entry-level Data
                Science roles.
              </p>
            </div>

            <div className="space-y-3">
              {infoItems.map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-gray-500">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                    <Icon size={14} className="text-indigo-400" />
                  </div>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 text-center hover:border-indigo-500/30 hover:bg-white/[0.05] transition-all duration-300 group cursor-default"
              >
                <div className="text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent mb-1">
                  {s.value}
                </div>
                <div className="text-gray-500 text-sm">{s.label}</div>
              </motion.div>
            ))}

            {/* Open to work card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.62 }}
              className="col-span-2 bg-gradient-to-r from-indigo-600/[0.08] to-violet-600/[0.08] border border-indigo-500/20 rounded-2xl p-5 hover:border-indigo-500/40 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-semibold">Open to Work</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Actively seeking internships and entry-level roles in Data Science, ML Engineering,
                and AI. Based in Islamabad — remote or hybrid preferred.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
