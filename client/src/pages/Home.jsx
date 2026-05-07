import React from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import ParticlesBackground from '../components/ParticlesBackground'
import Terminal from '../components/Terminal'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'
import {
  aboutCards,
  skillGroups,
  projects,
  experiences,
  achievements,
  certifications,
  stats,
} from '../data/portfolio'

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <ParticlesBackground />
      <Navbar />
      <Hero />

      <section id="about" className="container mx-auto px-6 py-24">
        <SectionHeading
          eyebrow="About"
          title="Futuristic builder with a startup mindset"
          description="Designing and shipping products across full-stack web, Android, and AI experiences."
        />
        <div className="grid md:grid-cols-2 gap-6">
          {aboutCards.map((card, index) => (
            <GlassCard key={card.title} tilt className="p-6" >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.08 }}
              >
                <h3 className="text-xl font-semibold">{card.title}</h3>
                <p className="mt-3 text-gray-300 leading-7">{card.text}</p>
              </motion.div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="skills" className="container mx-auto px-6 py-24">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to build"
          description="A balanced mix for web, mobile, backend, and applied AI work."
        />
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <GlassCard key={group.title} tilt className="p-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.06 }}
              >
                <h3 className="text-lg font-semibold mb-4">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-gray-200">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="projects" className="container mx-auto px-6 py-24">
        <SectionHeading
          eyebrow="Projects"
          title="Selected projects"
          description="A straightforward look at the work I’ve built."
        />
        <div className="grid xl:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <GlassCard key={project.name} tilt className="h-full border border-white/10 bg-white/5 overflow-hidden group">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ y: -4 }}
                transition={{ delay: index * 0.08, type: 'spring', stiffness: 180, damping: 18 }}
                className="space-y-5 p-6"
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ scale: 1.06, rotate: 2 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className={`shrink-0 rounded-2xl border border-white/10 bg-gradient-to-br ${project.accent} p-2 shadow-[0_18px_50px_rgba(0,0,0,0.24)]`}
                  >
                    <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl bg-[#0b1220]/85 border border-white/10">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="h-11 w-11 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.28)] transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </motion.div>

                  <div className="min-w-0 flex-1 pt-1">
                    <motion.h3
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: index * 0.08 + 0.05 }}
                      className="text-2xl font-semibold"
                    >
                      {project.name}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: index * 0.08 + 0.1 }}
                      className="mt-1 text-gray-400 text-sm uppercase tracking-[0.25em]"
                    >
                      {project.role}
                    </motion.p>
                  </div>
                </div>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.08 + 0.12 }}
                  className="text-gray-300 leading-7"
                >
                  {project.description}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.08 + 0.16 }}
                  className="flex flex-wrap gap-2.5 pt-1"
                >
                  {project.tech.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: index * 0.08 + 0.2 + techIndex * 0.03 }}
                      whileHover={{ y: -2, scale: 1.03 }}
                      className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-sm text-gray-200"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href={project.live} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg project-cta text-sm hover:scale-[1.02] transition">
                    Live Demo
                  </a>
                  <a href={project.github} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg btn-neon text-sm hover:scale-[1.02] transition">
                    GitHub
                  </a>
                </div>
              </motion.div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="experience" className="container mx-auto px-6 py-24">
        <SectionHeading eyebrow="Experience" title="Leadership and ecosystem building" />
        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((item, index) => (
            <GlassCard key={item} className="p-6">
              <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                <p className="text-neon text-sm uppercase tracking-[0.25em]">0{index + 1}</p>
                <h3 className="mt-2 text-xl font-semibold">{item}</h3>
              </motion.div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="achievements" className="container mx-auto px-6 py-24">
        <SectionHeading eyebrow="Achievements" title="Validated milestones" />
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {achievements.map((item) => (
            <GlassCard key={item} tilt className="p-6">
              <p className="text-lg font-medium">{item}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="certifications" className="container mx-auto px-6 py-24">
        <SectionHeading eyebrow="Certifications" title="Continuous learning" />
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {certifications.map((item, index) => (
            <GlassCard key={item} className="p-6">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }}>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon/20 to-glow/20 mb-4" />
                <p className="text-lg font-medium">{item}</p>
              </motion.div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="terminal" className="container mx-auto px-6 py-24">
        <SectionHeading eyebrow="Terminal" title="Interact with the portfolio" description="Command-driven, premium, and a little bit cyberpunk." />
        <Terminal />
      </section>

      <section id="contact" className="container mx-auto px-6 py-24">
        <SectionHeading eyebrow="Contact" title="Start a conversation" />
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
          <ContactForm />
          <GlassCard className="p-6">
            <h3 className="text-xl font-semibold mb-4">Quick facts</h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      <Footer />
    </main>
  )
}
