import React from 'react'
import { motion } from 'framer-motion'
import useTypewriter from '../hooks/useTypewriter'
import profileImage from '../assets/profile.png'
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react'

export default function Hero() {
  const { text, blink } = useTypewriter([
    'Full Stack Developer',
    'Android Developer',
    'AI Enthusiast',
    'Startup Builder'
  ], 100, 1400)

  const socials = [
    { icon: Github, url: 'https://github.com/NidadavoluNandini', label: 'GitHub' },
    { icon: Linkedin, url: 'https://www.linkedin.com/in/nidadavolu-nandini-bba9a02a4', label: 'LinkedIn' },
    { icon: Mail, url: 'mailto:nidadavolunandini@gmail.com', label: 'Email' },
  ]

  // Accent badge positions and colors for right side
  const badges = [
    { label: '3+\nProjects', color: 'bg-amber-400', pos: 'top-12 -right-6' },
    { label: '100+\nDownloads', color: 'bg-green-400', pos: 'bottom-32 -right-8' },
    { label: '2nd Place\nHackathon', color: 'bg-yellow-400', pos: 'bottom-12 -left-6' },
  ]

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-neon text-sm uppercase tracking-[0.35em] font-medium mb-6"
          >
            ✨ Introduction
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-4"
          >
            <span className="text-white">Full Stack</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon via-glow to-neon">
              Developer.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-300 mb-3 leading-relaxed max-w-lg"
          >
            {text}
            <span className={`ml-1 ${blink ? 'opacity-100' : 'opacity-30'}`}>|</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 leading-8 mb-8 max-w-lg text-sm md:text-base"
          >
            B.Tech CSE student at RGUKT IIIT Ongole (9.2 CGPA). Passionate about building AI-powered, 
            high-utility products with excellent UX and scalable engineering foundations. 
            Active in the startup ecosystem.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 mb-8"
          >
            <a href="#projects" className="group px-6 py-3 rounded-lg btn-neon text-sm font-semibold hover:scale-105 transition inline-flex items-center gap-2">
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" download className="px-6 py-3 rounded-lg project-cta text-sm font-semibold hover:scale-105 transition">
              Download Resume
            </a>
            <a href="#contact" className="px-6 py-3 rounded-lg border border-white/10 hover:border-white/30 text-sm font-semibold hover:scale-105 transition">
              Contact Me
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4"
          >
            {socials.map(({ icon: Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg border border-white/10 hover:border-neon/50 hover:bg-neon/5 transition"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Profile Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center"
        >
          {/* Glow Background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-neon/10 via-glow/10 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-glow/10 to-transparent rounded-full blur-3xl" />
          </div>

          {/* Profile Circle */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              y: [0, -20, 0],
              rotate: [0, 2, 0, -2, 0]
            }}
            transition={{ 
              delay: 0.3,
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
            className="relative w-72 h-72 md:w-96 md:h-96"
          >
            <motion.div 
              className="absolute inset-0 rounded-full border-2 border-neon/30 neon-glow"
              animate={{ 
                boxShadow: [
                  "0 0 20px rgba(0, 230, 255, 0.3)",
                  "0 0 40px rgba(0, 230, 255, 0.6)",
                  "0 0 20px rgba(0, 230, 255, 0.3)"
                ] 
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <div className="absolute inset-4 rounded-full overflow-hidden border border-white/10">
              <img src={profileImage} alt="Nandini" className="w-full h-full object-cover" />
            </div>
            <motion.div 
              className="absolute inset-0 rounded-full bg-gradient-to-br from-neon/20 via-transparent to-glow/20 mix-blend-overlay"
              animate={{ opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>

          {/* Accent Badges */}
          {badges.map((badge, idx) => (
            <motion.div
              key={badge.label}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              className={`absolute ${badge.pos} ${badge.color} rounded-xl p-4 text-black text-center text-xs font-bold shadow-lg hover:scale-110 transition`}
            >
              {badge.label}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
