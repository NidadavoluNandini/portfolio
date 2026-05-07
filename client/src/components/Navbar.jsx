import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const PRIMARY = ['Home', 'About', 'Projects', 'Contact']
const MORE = ['Skills', 'Experience', 'Achievements', 'Certifications', 'Terminal']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)

    const sections = Array.from(document.querySelectorAll('section[id]'))
    const onSpy = () => {
      let current = 'home'
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect()
        if (rect.top <= 120 && rect.bottom > 120) {
          current = sec.id
          break
        }
      }
      setActive(current)
    }
    window.addEventListener('scroll', onSpy, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scroll', onSpy)
    }
  }, [])

  // close more menu when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false)
    }
    window.addEventListener('click', handler)
    return () => window.removeEventListener('click', handler)
  }, [])

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-40 top-4 px-4 md:px-12 ${scrolled ? 'backdrop-blur-md bg-black/40' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md bg-gradient-to-br from-neon to-glow neon-glow flex items-center justify-center text-black font-bold">NN</div>
          <span className="text-white font-semibold tracking-wide">Nandini</span>
        </a>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex gap-5 items-center text-gray-300">
            {PRIMARY.map((l) => {
              const id = l.toLowerCase()
              return (
                <a key={l} href={`#${id}`} className={`text-sm transition ${active === id ? 'text-white font-semibold' : 'hover:text-white'}`}>
                  {l}
                </a>
              )
            })}
          </div>

          <div className="relative" ref={moreRef}>
            <button onClick={() => setMoreOpen((s) => !s)} className="text-sm px-3 py-2 rounded-md text-gray-300 hover:text-white">More ▾</button>
            {moreOpen && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="absolute right-0 mt-2 w-44 bg-black/70 backdrop-blur rounded-lg border border-white/10 overflow-hidden">
                {MORE.map((m) => (
                  <a key={m} href={`#${m.toLowerCase()}`} className="block px-4 py-2 text-sm text-gray-200 hover:bg-white/5" onClick={() => setMoreOpen(false)}>
                    {m}
                  </a>
                ))}
                <div className="border-t border-white/6" />
                <a href="/resume.pdf" target="_blank" rel="noreferrer" className="block px-4 py-2 text-sm text-neon hover:bg-white/5">Download Resume</a>
              </motion.div>
            )}
          </div>

          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="ml-2 px-3 py-2 rounded-md project-cta text-sm font-semibold">Resume</a>
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen((s) => !s)} aria-label="menu">
          <div className="w-6 h-0.5 bg-white mb-1" />
          <div className="w-6 h-0.5 bg-white mb-1" />
          <div className="w-6 h-0.5 bg-white" />
        </button>
      </div>

      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="md:hidden mt-4">
          <div className="bg-black/70 backdrop-blur rounded-lg p-4 mx-3">
            {PRIMARY.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="block py-2 text-gray-300" onClick={() => setOpen(false)}>
                {l}
              </a>
            ))}
            <div className="border-t border-white/6 my-2" />
            {MORE.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="block py-2 text-gray-300" onClick={() => setOpen(false)}>
                {l}
              </a>
            ))}
            <div className="border-t border-white/6 my-2" />
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="block py-2 text-neon font-semibold">Download Resume</a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
