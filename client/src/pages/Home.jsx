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
            <GlassCard key={project.name} className="h-full border border-white/10 bg-white/5 overflow-hidden">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08 }}
                className="space-y-5 p-6"
              >
                <div className={`rounded-3xl border border-white/10 bg-gradient-to-br ${project.accent} p-4 shadow-[0_18px_70px_rgba(0,0,0,0.28)]`}>
                  <div className="overflow-hidden rounded-2xl bg-[#0b1220]/85 border border-white/10">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-52 w-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">{project.name}</h3>
                  <p className="mt-1 text-gray-400 text-sm uppercase tracking-[0.25em]">{project.role}</p>
                </div>
                <p className="text-gray-300 leading-7">{project.description}</p>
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
