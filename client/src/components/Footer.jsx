import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone } from 'lucide-react'

const socials = [
  { icon: Github, label: 'GitHub', url: 'https://github.com/NidadavoluNandini', color: 'hover:text-white' },
  { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/nidadavolu-nandini-bba9a02a4', color: 'hover:text-blue-400' },
  { icon: Mail, label: 'Email', url: 'mailto:nidadavolunandini@gmail.com', color: 'hover:text-neon' },
  { icon: Phone, label: 'Phone', url: 'tel:6305747282', color: 'hover:text-green-400' },
]

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="border-t border-white/10 bg-black/30 py-12"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-3">Nandini Nidadavolu</h3>
            <p className="text-gray-400 text-sm leading-6">
              Building simple, useful products with a focus on clean design and clear outcomes.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-white transition">Home</a></li>
              <li><a href="#projects" className="hover:text-white transition">Projects</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              <li><a href="/resume.pdf" target="_blank" rel="noreferrer" className="hover:text-white transition">Resume</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Connect</h4>
            <div className="flex gap-4">
              {socials.map(({ icon: Icon, label, url, color }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={`p-2 rounded-lg border border-white/10 hover:border-white/20 transition ${color}`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; 2024 Nandini Nidadavolu. All rights reserved.</p>
          <p>Designed with a minimal, content-first layout</p>
        </div>
      </div>
    </motion.footer>
  )
}
