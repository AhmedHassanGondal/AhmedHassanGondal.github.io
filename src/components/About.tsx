import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMapPin, FiMail, FiGithub, FiBook, FiDownload } from 'react-icons/fi'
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

        <div className="grid lg:grid-cols-[auto_1fr] gap-12 xl:gap-20 items-start">

          {/* Photo column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="hidden lg:flex flex-col items-center gap-5"
          >
            {/* Photo frame */}
            <div className="relative">
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-indigo-500/25 via-violet-500/15 to-cyan-500/15 blur-xl" />
              <div className="relative p-[2px] rounded-2xl bg-gradient-to-br from-indigo-500/60 via-violet-500/40 to-cyan-400/40">
                <img
                  src="/profile.jpg"
                  alt="Ahmed Hassan Gondal"
                  className="w-52 h-64 object-cover object-top rounded-2xl"
                />
              </div>
              {/* Name card below photo */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#0d1220] border border-white/[0.09] rounded-xl px-4 py-2 text-center whitespace-nowrap shadow-xl shadow-black/40"
              >
                <p className="text-white text-sm font-semibold">Ahmed Hassan</p>
                <p className="text-indigo-400 text-xs">Data Scientist</p>
              </motion.div>
            </div>

            {/* Resume download */}
            <a
              href="/CV.pdf"
              download="Ahmed_Hassan_Gondal_CV.pdf"
              className="mt-7 flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600/80 to-violet-600/80 border border-indigo-500/30 text-white text-sm font-semibold rounded-xl hover:from-indigo-500/90 hover:to-violet-500/90 hover:scale-105 transition-all duration-200 shadow-lg shadow-indigo-900/30"
            >
              <FiDownload size={14} />
              Download CV
            </a>
          </motion.div>

          {/* Bio + stats column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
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
                  <span className="text-violet-300 font-medium">
                    benchmarking DL models for robustness
                  </span>{' '}
                  under real-world degradations, to building{' '}
                  <span className="text-cyan-300 font-medium">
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

              <div className="space-y-3 mb-10">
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
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 text-center hover:border-indigo-500/30 hover:bg-white/[0.05] transition-all duration-300 cursor-default"
                >
                  <div className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent mb-1">
                    {s.value}
                  </div>
                  <div className="text-gray-500 text-xs leading-snug">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Open to work card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.62 }}
              className="mt-4 bg-gradient-to-r from-emerald-600/[0.07] to-teal-600/[0.07] border border-emerald-500/20 rounded-2xl p-5 hover:border-emerald-500/35 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-sm font-semibold">Open to Work</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Actively seeking internships and entry-level roles in Data Science, ML Engineering,
                and AI. Based in Islamabad — remote or hybrid preferred.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
