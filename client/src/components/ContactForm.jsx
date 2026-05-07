import React, { useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'

const initialState = { name: '', email: '', message: '' }

export default function ContactForm() {
  const [form, setForm] = useState(initialState)
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  const apiBase = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '')

  const submit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setFeedback('')
    try {
      const response = await axios.post(`${apiBase}/api/contact`, form, {
        headers: { 'Content-Type': 'application/json' },
      })
      console.log('Contact form response:', response.data)
      setStatus('success')
      setFeedback('Your message has been sent successfully.')
      setForm(initialState)
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('error')
      const serverMessage = error?.response?.data?.error
      setFeedback(serverMessage || 'Failed to send message. Please try again.')
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      onSubmit={submit}
      className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      <input
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Your name"
        className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-neon/60"
      />
      <input
        required
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="Your email"
        className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-neon/60"
      />
      <textarea
        required
        rows={5}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="Tell me about your idea..."
        className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-neon/60"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="rounded-xl bg-gradient-to-r from-neon/20 to-glow/20 px-5 py-3 font-medium border border-white/10 hover:scale-[1.01] transition disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
      {feedback ? <p className={status === 'error' ? 'text-red-300' : 'text-cyan-300'}>{feedback}</p> : null}
    </motion.form>
  )
}