'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  const [server, setServer] = useState(null)

  useEffect(() => {
    async function fetchServer() {
      try {
        const res = await fetch('/api/server')
        const data = await res.json()
        setServer(data)
      } catch {}
    }

    fetchServer()
    const interval = setInterval(fetchServer, 15000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center text-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-700/20 to-blue-500/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl px-6"
      >
        <h1 className="text-6xl md:text-8xl font-black mb-6">
          NYX SMP
        </h1>

        <p className="text-xl text-gray-300 mb-8">
          An immersive survival experience with custom systems,
          events, progression, economy, and competitive gameplay.
        </p>

        <div className="glass rounded-2xl p-5 inline-flex items-center gap-4 glow mb-6">
          <span className="font-mono text-lg">
            play.nyxevents.xyz
          </span>
          <button
            onClick={() => navigator.clipboard.writeText('play.nyxevents.xyz')}
            className="bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded-xl transition"
          >
            Copy IP
          </button>
        </div>

        <div className="mb-10">
          {server ? (
            <div className="inline-flex items-center gap-3 glass rounded-full px-5 py-2">
              <div className={`w-2.5 h-2.5 rounded-full ${server.online ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-sm">
                {server.online
                  ? `${server.players?.online ?? 0} / ${server.players?.max ?? '?'} players online`
                  : 'Server offline'
                }
              </span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-3 glass rounded-full px-5 py-2">
              <div className="w-2.5 h-2.5 rounded-full bg-gray-500" />
              <span className="text-sm text-gray-400">Connecting...</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://discord.gg/nyxsmp" className="px-6 py-3 rounded-2xl glass hover:scale-105 transition glow">
            Join Server
          </a>
          <a href="https://discord.gg/nyxsmp" className="px-6 py-3 rounded-2xl glass hover:scale-105 transition glow">
            Discord
          </a>
          <a href="#store" className="px-6 py-3 rounded-2xl glass hover:scale-105 transition glow">
            Store
          </a>
        </div>
      </motion.div>
    </section>
  )
}
