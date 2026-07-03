'use client'

import { useEffect, useState } from 'react'

export default function Stats() {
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

  const stats = [
    [
      server?.online ? server.players?.online ?? 0 : 'Offline',
      'Online Now'
    ],
    [
      server?.uptime || '0d 0h 0m',
      'Uptime'
    ],
    [
      server?.tps ?? 20,
      'TPS'
    ],
    [
      server?.version || '1.20+',
      'Version'
    ]
  ]

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">
        {stats.map(([value, label]) => (
          <div key={label} className="glass rounded-3xl p-8 text-center glow">
            <div className="text-4xl font-black mb-2">
              {value}
            </div>
            <div className="text-gray-400">
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
