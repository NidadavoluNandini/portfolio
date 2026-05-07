import React from 'react'

export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/80 z-50">
      <div className="text-center">
        <div className="mb-4 text-xl">Initializing Portfolio…</div>
        <div className="w-72 h-2 bg-gray-700 rounded overflow-hidden">
          <div className="h-full bg-gradient-to-r from-neon to-glow animate-[progress_3s_linear_infinite]" style={{width: '35%'}} />
        </div>
        <style>{`@keyframes progress { 0% { transform: translateX(-100%);} 100% { transform: translateX(100%);} }`}</style>
      </div>
    </div>
  )
}
