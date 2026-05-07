import React from 'react'

export default function ParticlesBackground() {
  const particles = Array.from({ length: 18 })

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((_, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-white/10 blur-[1px] animate-pulse"
          style={{
            width: `${4 + (index % 5)}px`,
            height: `${4 + (index % 5)}px`,
            left: `${(index * 13) % 100}%`,
            top: `${(index * 19) % 100}%`,
            boxShadow: '0 0 18px rgba(0,230,255,0.35)',
            animationDuration: `${3 + (index % 6)}s`,
          }}
        />
      ))}
    </div>
  )
}