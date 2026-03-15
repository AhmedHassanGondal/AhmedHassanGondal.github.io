import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiBookOpen, FiCalendar, FiMapPin, FiAward } from 'react-icons/fi'

const courses = [
  'Data Structures & Algorithms',
  'Machine Learning',
  'Artificial Intelligence',
  'Database Systems',
  'Computer Vision',
  'Software Engineering',
  'Operating Systems',
  'Computer Networks',
  'Probability & Statistics',
  'Linear Algebra',
]

const highlights = [
  { icon: FiAward, label: 'Degree', value: 'BS Computer Science' },
  { icon: FiBookOpen, label: 'University', value: 'FAST-NUCES, CFD Campus' },
  { icon: FiCalendar, label: 'Duration', value: '2022 – 2026' },
  { icon: FiMapPin, label: 'Campus', value: 'Faisalabad, Pakistan' },
]

const Education = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" className="py-28 bg-[#030712] relative overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] bg-indigo-600/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-600/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            Academic Background
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Education</h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* ── Main card ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3 relative bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 overflow-hidden hover:border-indigo-500/25 transition-all duration-300"
          >
            {/* top shimmer */}
            <div className="absolute -top-px left-12 right-12 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
            {/* inner glow */}
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-indigo-500/[0.06] rounded-full blur-2xl pointer-events-none" />

            {/* Institution logo placeholder + name */}
            <div className="flex items-start gap-5 mb-8 relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600/30 to-violet-600/20 border border-indigo-500/20 flex items-center justify-center shrink-0">
                <span className="text-2xl font-extrabold bg-gradient-to-br from-indigo-300 to-violet-300 bg-clip-text text-transparent">
                  NU
                </span>
              </div>
              <div>
                <h3 className="text-white text-xl font-bold leading-tight mb-1">
                  FAST – National University of Computer &amp; Emerging Sciences
                </h3>
                <p className="text-indigo-400 text-sm font-medium">
                  Bachelor of Science in Computer Science
                </p>
                <p className="text-gray-500 text-xs mt-1 flex items-center gap-1">
                  <FiMapPin size={11} />
                  CFD Campus, Faisalabad
                </p>
              </div>
            </div>

            {/* Timeline bar */}
            <div className="flex items-center gap-4 mb-8 relative">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <FiCalendar size={14} className="text-indigo-400 shrink-0" />
                <span>Sep 2022</span>
              </div>
              <div className="flex-1 relative h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: '95%' } : { width: 0 }}
                  transition={{ duration: 1.4, delay: 0.5, ease: 'easeOut' }}
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                />
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>Jun 2026</span>
                <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                  Final Year
                </span>
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map(({ icon: Icon, label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.07 }}
                  className="flex items-center gap-3 p-3 bg-white/[0.03] rounded-xl border border-white/[0.06]"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                    <Icon size={14} className="text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-[10px] uppercase tracking-widest">{label}</p>
                    <p className="text-gray-200 text-sm font-medium leading-tight">{value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Coursework card ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 bg-white/[0.03] border border-white/[0.08] rounded-2xl p-7 hover:border-violet-500/20 transition-all duration-300"
          >
            <h4 className="text-white font-semibold text-base mb-5 flex items-center gap-2">
              <FiBookOpen size={16} className="text-violet-400" />
              Relevant Coursework
            </h4>

            <div className="flex flex-wrap gap-2">
              {courses.map((course, i) => (
                <motion.span
                  key={course}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.35, delay: 0.35 + i * 0.045 }}
                  className="px-3 py-1.5 text-xs text-gray-300 bg-white/[0.04] border border-white/[0.07] rounded-full hover:border-violet-500/30 hover:text-violet-300 hover:bg-violet-500/[0.05] transition-all duration-200"
                >
                  {course}
                </motion.span>
              ))}
            </div>

            {/* GPA placeholder — remove or update if you want to add CGPA */}
            <div className="mt-8 pt-5 border-t border-white/[0.06]">
              <p className="text-gray-600 text-[11px] uppercase tracking-widest mb-1">Status</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-sm font-medium">
                  Currently enrolled — graduating 2026
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Education
