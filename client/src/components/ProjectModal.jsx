import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    return () => (document.body.style.overflow = 'auto')
  }, [isOpen])

  if (!project) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0b1220]/95 backdrop-blur-xl p-8"
          >
            <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-lg hover:bg-white/5 transition">
              <X className="w-6 h-6" />
            </button>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/20 mb-6">
              <img src={project.image} alt={project.name} className="h-52 w-full object-cover" />
            </div>

            <h2 className="text-3xl font-bold">{project.name}</h2>
            <p className="mt-2 text-gray-400 text-sm uppercase tracking-[0.28em]">{project.role}</p>

            <div className="mt-6 space-y-6">
              <p className="text-gray-300 leading-8">{project.description}</p>
            </div>

            <div className="mt-8 flex gap-4">
              <a href={project.live} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-lg project-cta font-semibold hover:scale-[1.02] transition">
                View Live Demo
              </a>
              <a href={project.github} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-lg btn-neon font-semibold hover:scale-[1.02] transition">
                View on GitHub
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
