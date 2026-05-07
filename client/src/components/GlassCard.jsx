import React from 'react'
import { motion } from 'framer-motion'

export default function GlassCard({ className = '', children, tilt = false }) {
  const Component = tilt ? motion.div : 'div'
  const motionProps = tilt
    ? {
        whileHover: { rotateX: 2, rotateY: -2, y: -4, scale: 1.01 },
        transition: { type: 'spring', stiffness: 220, damping: 18 },
      }
    : {}

  return (
    <Component
      {...motionProps}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_12px_60px_rgba(0,0,0,0.35)] ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-60 pointer-events-none" />
      <div className="relative">{children}</div>
    </Component>
  )
}