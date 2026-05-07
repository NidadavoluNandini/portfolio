import React, { useEffect, useRef } from 'react'

// Lightweight custom cursor with glow effect
export default function AnimatedCursor() {
  const dotRef = useRef(null)
  const outlineRef = useRef(null)

  useEffect(() => {
    const move = (e) => {
      const { clientX: x, clientY: y } = e
      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
        outlineRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
    }

    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <div ref={outlineRef} className="pointer-events-none fixed w-10 h-10 rounded-full -translate-x-1/2 -translate-y-1/2 bg-neon/10 blur-xl mix-blend-screen" />
      <div ref={dotRef} className="pointer-events-none fixed w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2 bg-neon shadow-[0_0_12px_rgba(0,230,255,0.8)]" />
    </>
  )
}
