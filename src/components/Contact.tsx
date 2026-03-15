import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'
import { personalInfo } from '../data'

const contactItems = [
  {
    icon: FiMail,
    label: 'Email',
    display: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    display: 'AhmedHassanGondal',
    href: personalInfo.github,
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    display: 'ahmed-hassan-gondal',
    href: personalInfo.linkedin,
  },
  {
    icon: FiMapPin,
    label: 'Location',
    display: 'Islamabad, Pakistan',
    href: null,
  },
]

const Contact = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-28 bg-[#030712]">
      <div ref={ref} className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            Get In Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact</h2>
          <p className="text-gray-500 text-base max-w-lg leading-relaxed">
            I'm actively looking for internship and job opportunities in Data Science and ML. Whether
            you have a question, want to collaborate, or just want to say hi — reach out!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Contact info list */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            {contactItems.map(({ icon: Icon, label, display, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                className="flex items-center gap-4 p-4 bg-white/[0.03] border border-white/[0.07] rounded-xl hover:border-indigo-500/25 hover:bg-white/[0.05] transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0 group-hover:bg-indigo-500/15 transition-colors">
                  <Icon size={17} className="text-indigo-400" />
                </div>
                <div>
                  <div className="text-gray-600 text-[11px] uppercase tracking-widest mb-0.5">
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noreferrer"
                      className="text-gray-200 text-sm font-medium hover:text-indigo-300 transition-colors"
                    >
                      {display}
                    </a>
                  ) : (
                    <span className="text-gray-200 text-sm font-medium">{display}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-gradient-to-br from-indigo-600/[0.08] to-violet-600/[0.08] border border-indigo-500/20 rounded-2xl p-7 flex flex-col justify-between overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/[0.06] rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-violet-500/[0.06] rounded-full blur-2xl pointer-events-none" />

            <div className="relative">
              <h3 className="text-white text-2xl font-bold mb-3">Let's work together</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                I bring enthusiasm, fresh perspectives, and strong Python & ML fundamentals. Whether
                it's an internship, collaboration, or freelance project — I'm ready to contribute
                and grow.
              </p>
            </div>

            <div className="relative space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/20 text-sm"
              >
                <FiMail size={16} />
                Send an Email
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 border border-indigo-500/30 text-indigo-300 font-semibold rounded-xl hover:bg-indigo-500/10 hover:border-indigo-400/40 transition-all duration-200 hover:scale-[1.02] text-sm"
              >
                <FiLinkedin size={16} />
                Connect on LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 border border-white/10 text-gray-300 font-semibold rounded-xl hover:bg-white/[0.05] hover:border-white/20 transition-all duration-200 hover:scale-[1.02] text-sm"
              >
                <FiGithub size={16} />
                View GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
