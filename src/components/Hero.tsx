import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiDownload } from 'react-icons/fi'
import NeuralBackground from './NeuralBackground'
import { personalInfo } from '../data'

const TITLES = ['Data Scientist', 'ML Engineer', 'Python Developer', 'AI Enthusiast']

const Hero = () => {
  const [titleIdx, setTitleIdx] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = TITLES[titleIdx]
    let t: ReturnType<typeof setTimeout>

    if (!deleting && text.length < current.length) {
      t = setTimeout(() => setText(current.slice(0, text.length + 1)), 75)
    } else if (!deleting && text.length === current.length) {
      t = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && text.length > 0) {
      t = setTimeout(() => setText(current.slice(0, text.length - 1)), 38)
    } else {
      setDeleting(false)
      setTitleIdx((i) => (i + 1) % TITLES.length)
    }

    return () => clearTimeout(t)
  }, [text, deleting, titleIdx])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030712]">
      <NeuralBackground />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-indigo-600/[0.06] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-violet-600/[0.06] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-[300px] h-[300px] bg-cyan-600/[0.04] rounded-full blur-3xl pointer-events-none" />

      {/* Fade to bottom */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT: Text content ─────────────────────── */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-300 text-sm font-medium mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to Work — Internships & Full-time Roles
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-4 leading-[1.1] tracking-tight"
            >
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Ahmed
              </span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-xl sm:text-2xl font-semibold text-gray-300 mb-5 h-10 flex items-center justify-center lg:justify-start gap-1"
            >
              <span className="text-violet-400">Aspiring&nbsp;</span>
              <span className="text-white">{text}</span>
              <span className="text-violet-400 animate-pulse">|</span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="text-gray-400 text-base sm:text-lg max-w-lg mx-auto lg:mx-0 mb-9 leading-relaxed"
            >
              CS student turning raw data into intelligent systems. Passionate about{' '}
              <span className="text-indigo-300">ML</span>,{' '}
              <span className="text-violet-300">Deep Learning</span>, and{' '}
              <span className="text-cyan-300">Computer Vision</span>.
            </motion.p>

            {/* CTA buttons row 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 mb-4"
            >
              {/* Primary: Resume */}
              <a
                href="/CV.pdf"
                download="Ahmed_Hassan_Gondal_CV.pdf"
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl hover:from-indigo-500 hover:to-violet-500 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/25 w-full sm:w-auto justify-center"
              >
                <FiDownload size={17} />
                Download Résumé
              </a>
              {/* Secondary: GitHub */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white/[0.06] border border-white/[0.12] text-gray-200 font-semibold rounded-xl hover:bg-white/[0.1] hover:border-white/20 transition-all duration-200 hover:scale-105 w-full sm:w-auto justify-center"
              >
                <FiGithub size={17} />
                GitHub
              </a>
            </motion.div>

            {/* Links row 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-3"
            >
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-indigo-500/30 text-indigo-300 text-sm font-medium rounded-xl hover:bg-indigo-500/10 transition-all duration-200 hover:scale-105"
              >
                <FiLinkedin size={15} />
                LinkedIn
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 px-5 py-2.5 border border-white/[0.08] text-gray-400 text-sm font-medium rounded-xl hover:bg-white/[0.05] transition-all duration-200 hover:scale-105"
              >
                <FiMail size={15} />
                Email
              </a>
            </motion.div>
          </div>

          {/* ── RIGHT: Profile photo ────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-indigo-500/30 via-violet-500/20 to-cyan-500/20 blur-2xl" />
              {/* Gradient border ring */}
              <div className="relative p-[3px] rounded-full bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400">
                <div className="p-[3px] rounded-full bg-[#030712]">
                  <img
                    src="/profile.jpg"
                    alt="Ahmed Hassan Gondal"
                    className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Floating badge — top right */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.4, type: 'spring' }}
                className="absolute -top-2 -right-2 sm:top-4 sm:right-0 bg-[#0f1629] border border-indigo-500/30 rounded-2xl px-3 py-2 shadow-xl shadow-black/40"
              >
                <div className="text-xs text-gray-500 leading-none mb-0.5">Experience</div>
                <div className="text-sm font-bold text-white">2+ Years</div>
              </motion.div>

              {/* Floating badge — bottom left */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.05, duration: 0.4, type: 'spring' }}
                className="absolute -bottom-2 -left-2 sm:bottom-6 sm:-left-6 bg-[#0f1629] border border-violet-500/30 rounded-2xl px-3 py-2 shadow-xl shadow-black/40"
              >
                <div className="text-xs text-gray-500 leading-none mb-0.5">Projects</div>
                <div className="text-sm font-bold text-white">5+ Built</div>
              </motion.div>

              {/* Tech dot decorations */}
              <div className="absolute top-8 -left-8 w-3 h-3 rounded-full bg-indigo-500/60 blur-[1px]" />
              <div className="absolute bottom-12 -right-6 w-2 h-2 rounded-full bg-cyan-400/60 blur-[1px]" />
              <div className="absolute top-1/2 -right-10 w-1.5 h-1.5 rounded-full bg-violet-400/60" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-col items-center gap-2 text-gray-600 hover:text-gray-400 transition-colors mx-auto mt-16"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            <FiArrowDown size={14} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}

export default Hero
