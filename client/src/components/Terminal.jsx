import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { terminalCommands } from '../data/portfolio'

export default function Terminal() {
  const [input, setInput] = useState('help')
  const [history, setHistory] = useState([{ type: 'system', text: 'Type help to explore the portfolio terminal.' }])

  const available = useMemo(() => Object.keys(terminalCommands), [])

  const runCommand = (command) => {
    const normalized = command.trim().toLowerCase()
    const result = terminalCommands[normalized] || `Unknown command. Try: ${available.join(', ')}`
    setHistory((prev) => [...prev, { type: 'prompt', text: `> ${normalized || 'help'}` }, { type: 'output', text: result }])
    setInput('')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      className="rounded-3xl border border-white/10 bg-[#040712]/80 backdrop-blur-xl overflow-hidden shadow-[0_0_80px_rgba(0,230,255,0.08)]"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
        <span className="w-3 h-3 rounded-full bg-red-500/90" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/90" />
        <span className="w-3 h-3 rounded-full bg-green-500/90" />
        <span className="ml-3 text-xs uppercase tracking-[0.35em] text-gray-400">Interactive Terminal</span>
      </div>
      <div className="p-4 font-mono text-sm text-gray-200 space-y-2 min-h-[240px]">
        {history.map((entry, index) => (
          <div key={`${entry.type}-${index}`} className={entry.type === 'output' ? 'text-cyan-300' : 'text-gray-200'}>
            {entry.text}
          </div>
        ))}
      </div>
      <form
        className="border-t border-white/10 bg-black/30 p-3 flex gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          runCommand(input)
        }}
      >
        <span className="font-mono text-neon">$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
          placeholder="Type a command..."
        />
        <button type="submit" className="px-4 py-2 rounded-lg bg-neon/10 border border-neon/20 text-white hover:bg-neon/20 transition">
          Run
        </button>
      </form>
    </motion.div>
  )
}