import React, { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = (window.scrollY / docHeight) * 100
      setProgress(Number.isFinite(scrolled) ? scrolled : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed left-0 top-0 w-full h-1 z-50">
      <div className="h-full bg-gradient-to-r from-neon to-glow shadow-xl" style={{ width: `${progress}%` }} />
    </div>
  )
}
