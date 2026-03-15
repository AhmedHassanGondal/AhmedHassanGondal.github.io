import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const CustomCursor = () => {
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)

  // Dot follows cursor exactly
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)

  // Ring follows with a spring lag
  const springCfg = { damping: 22, stiffness: 260, mass: 0.55 }
  const ringX = useSpring(dotX, springCfg)
  const ringY = useSpring(dotY, springCfg)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX)
      dotY.set(e.clientY)
      if (!visible) setVisible(true)
    }
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)
    const onDown = () => setClicking(true)
    const onUp = () => setClicking(false)
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      setHovering(
        !!t.closest('a, button, input, textarea, select, [role="button"], label')
      )
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    document.addEventListener('mouseover', onOver)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseover', onOver)
    }
  }, [dotX, dotY, visible])

  return (
    <div className="cursor-none-wrapper" aria-hidden>
      {/* Outer ring — lags behind, expands on hover */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border-2"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 48 : clicking ? 22 : 34,
          height: hovering ? 48 : clicking ? 22 : 34,
          borderColor: hovering
            ? 'rgba(167,139,250,0.85)'
            : 'rgba(99,102,241,0.55)',
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.18 }}
      />

      {/* Inner dot — instant tracking */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: clicking ? 10 : 7,
          height: clicking ? 10 : 7,
          backgroundColor: hovering ? '#c4b5fd' : '#818cf8',
          opacity: visible ? 1 : 0,
          scale: clicking ? 1.4 : 1,
        }}
        transition={{ duration: 0.12 }}
      />
    </div>
  )
}

export default CustomCursor
