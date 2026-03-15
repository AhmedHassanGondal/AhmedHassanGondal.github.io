import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { navLinks } from '../data'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Auto-highlight nav link based on scroll position
  useEffect(() => {
    const sectionIds = ['about', 'education', 'skills', 'projects', 'feedback', 'contact']
    const onScroll = () => {
      const y = window.scrollY + 140
      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setActive(id)
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030712]/80 backdrop-blur-xl border-b border-white/[0.06] shadow-2xl shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xl font-bold tracking-tight group"
        >
          <span className="text-white group-hover:text-indigo-300 transition-colors">Ahmed</span>
          <span className="text-indigo-400">.</span>
          <span className="text-gray-600 text-sm font-normal ml-1">portfolio</span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 relative group ${
                active === link.id ? 'text-indigo-400' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.title}
              <span
                className={`absolute -bottom-1 left-0 right-0 h-px bg-indigo-500 transition-transform duration-200 origin-left ${
                  active === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>
          ))}
          <a
            href="/CV.pdf"
            download="Ahmed_Hassan_Gondal_CV.pdf"
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold border border-indigo-500/40 text-indigo-300 rounded-lg hover:bg-indigo-500/10 transition-all duration-200 hover:scale-105"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Résumé
          </a>
          <a
            href="mailto:gondalahmed135@gmail.com"
            className="px-4 py-2 text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/20"
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-400 hover:text-white transition-colors p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#030712]/95 backdrop-blur-xl border-b border-white/[0.06]"
          >
            <nav className="px-6 py-5 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-gray-300 hover:text-white text-sm font-medium text-left transition-colors"
                >
                  {link.title}
                </button>
              ))}
              <a
                href="/CV.pdf"
                download="Ahmed_Hassan_Gondal_CV.pdf"
                className="w-fit flex items-center gap-1.5 px-4 py-2 text-sm font-semibold border border-indigo-500/40 text-indigo-300 rounded-lg"
              >
                Résumé
              </a>
              <a
                href="mailto:gondalahmed135@gmail.com"
                className="w-fit px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-lg"
              >
                Hire Me
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
