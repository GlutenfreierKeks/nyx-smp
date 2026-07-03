'use client'

import { useEffect, useState } from 'react'

export default function Stats() {
  const [data, setData] = useState({
    playersOnline: '...',
    totalPlayers: '1,200+',
    uptime: '99.9%',
    members: '15k+'
  })

  useEffect(() => {
    async function fetchServer() {
      try {
        const res = await fetch('/api/server')
        const server = await res.json()

        if (server.online) {
          setData(prev => ({
            ...prev,
            playersOnline: server.players.online,
          }))
        } else {
          setData(prev => ({ ...prev, playersOnline: 'Offline' }))
        }
      } catch {
        setData(prev => ({ ...prev, playersOnline: '?' }))
      }
    }

    fetchServer()
    const interval = setInterval(fetchServer, 30000)
    return () => clearInterval(interval)
  }, [])

  const stats = [
    [data.playersOnline, 'Online Now'],
    [data.totalPlayers, 'Total Players'],
    [data.members, 'Discord Members'],
    ['1.20+', 'Versions']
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
