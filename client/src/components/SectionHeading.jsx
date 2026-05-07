import React from 'react'
import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className="mb-10"
    >
      {eyebrow ? <p className="text-neon text-sm uppercase tracking-[0.35em] mb-3">{eyebrow}</p> : null}
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
      {description ? <p className="mt-3 text-gray-400 max-w-2xl">{description}</p> : null}
    </motion.div>
  )
}