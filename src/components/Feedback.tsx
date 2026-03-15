import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiSend, FiStar, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'

const STARS = [1, 2, 3, 4, 5]

const Feedback = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm] = useState({ name: '', email: '', rating: 0, message: '' })
  const [hover, setHover] = useState(0)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.rating === 0) return

    setStatus('loading')
    try {
      const body = new FormData()
      body.append('name', form.name)
      body.append('email', form.email)
      body.append('rating', `${form.rating}/5 stars`)
      body.append('message', form.message)
      body.append('_subject', `Portfolio Feedback from ${form.name}`)
      body.append('_captcha', 'false')
      const res = await fetch('https://formsubmit.co/ajax/gondalahmed135@gmail.com', {
        method: 'POST',
        body,
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', rating: 0, message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="feedback" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#0a0520]/60 to-[#030712] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-fuchsia-600/[0.05] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-violet-600/[0.05] rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-3xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="text-violet-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            Share Your Thoughts
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Leave{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Feedback
            </span>
          </h2>
          <p className="text-gray-500 text-base max-w-md mx-auto leading-relaxed">
            I value every opinion. Tell me what you liked, what could improve, or just drop a kind
            word — it means a lot!
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 backdrop-blur-sm shadow-2xl shadow-black/30"
        >
          {/* Card glow */}
          <div className="absolute -top-px inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 gap-4 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <FiCheckCircle size={32} className="text-emerald-400" />
              </div>
              <h3 className="text-white text-xl font-bold">Thank you!</h3>
              <p className="text-gray-400 text-sm max-w-xs">
                Your feedback has been received. I really appreciate you taking the time!
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-2 text-indigo-400 text-sm hover:text-indigo-300 transition-colors underline underline-offset-4"
              >
                Submit another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-widest">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all duration-200"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-widest">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all duration-200"
                  />
                </div>
              </div>

              {/* Star rating */}
              <div className="space-y-2">
                <label className="text-gray-400 text-xs font-medium uppercase tracking-widest">
                  Rating
                </label>
                <div className="flex items-center gap-2">
                  {STARS.map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, rating: star }))}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                      className="transition-transform duration-100 hover:scale-110"
                      aria-label={`Rate ${star} stars`}
                    >
                      <FiStar
                        size={26}
                        className={`transition-colors duration-150 ${
                          star <= (hover || form.rating)
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-700'
                        }`}
                      />
                    </button>
                  ))}
                  {form.rating > 0 && (
                    <span className="text-gray-500 text-xs ml-2">
                      {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!'][form.rating]}
                    </span>
                  )}
                </div>
                {form.rating === 0 && status !== 'idle' && (
                  <p className="text-red-400 text-xs">Please select a rating.</p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-gray-400 text-xs font-medium uppercase tracking-widest">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="What did you think of my portfolio? Any suggestions?"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all duration-200 resize-none"
                />
              </div>

              {/* Error state */}
              {status === 'error' && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/[0.08] border border-red-500/20 text-red-400 text-sm">
                  <FiAlertCircle size={16} />
                  <span>Something went wrong. Please try again or email me directly.</span>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-[1.01] hover:shadow-lg hover:shadow-indigo-500/20 text-sm disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {status === 'loading' ? (
                  <>
                    <svg
                      className="w-4 h-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>
                    <FiSend size={16} />
                    Send Feedback
                  </>
                )}
              </button>

              <p className="text-center text-gray-700 text-xs">
                Submissions go directly to my inbox. Your data is never shared.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default Feedback
