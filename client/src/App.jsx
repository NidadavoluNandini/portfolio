import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Loader from './components/Loader'
import AnimatedCursor from './components/AnimatedCursor'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
  return (
    <div className="dark bg-black text-white min-h-screen selection:bg-neon selection:text-black">
      <AnimatedCursor />
      <ScrollProgress />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Suspense>
    </div>
  )
}
