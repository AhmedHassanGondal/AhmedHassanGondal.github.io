import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'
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
      {/* Animated neural network canvas */}
      <NeuralBackground />

      {/* Glow blobs */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-indigo-600/[0.07] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-violet-600/[0.07] rounded-full blur-3xl pointer-events-none" />

      {/* Fade to bottom */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/[0.08] text-indigo-300 text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Open to Work — Available for Internships & Roles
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
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-300 mb-6 h-10 flex items-center justify-center gap-1"
        >
          <span className="text-indigo-400">Aspiring&nbsp;</span>
          <span className="text-white">{text}</span>
          <span className="text-indigo-400 animate-pulse">|</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          CS student turning raw data into intelligent systems. Passionate about{' '}
          <span className="text-indigo-300">ML</span>,{' '}
          <span className="text-indigo-300">Deep Learning</span>, and{' '}
          <span className="text-indigo-300">Computer Vision</span>.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-indigo-100 transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-white/10 w-full sm:w-auto justify-center"
          >
            <FiGithub size={18} />
            View GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-indigo-500/40 text-indigo-300 font-semibold rounded-xl hover:bg-indigo-500/10 transition-all duration-200 hover:scale-105 w-full sm:w-auto justify-center"
          >
            <FiLinkedin size={18} />
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 px-6 py-3 border border-white/10 text-gray-400 font-semibold rounded-xl hover:bg-white/[0.05] transition-all duration-200 hover:scale-105 w-full sm:w-auto justify-center"
          >
            <FiMail size={18} />
            Email Me
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-col items-center gap-2 text-gray-600 hover:text-gray-400 transition-colors mx-auto"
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
