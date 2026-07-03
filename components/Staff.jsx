'use client'

import { useEffect, useState } from 'react'

export default function Staff() {
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStaff() {
      try {
        const res = await fetch('/api/server')
        const data = await res.json()

        const allStaff = []

        if (data.staff?.online) {
          data.staff.online.forEach(s => {
            allStaff.push({ ...s, online: true })
          })
        }

        if (data.staff?.offline) {
          data.staff.offline.forEach(s => {
            allStaff.push({ ...s, online: false })
          })
        }

        setStaff(allStaff)
      } catch {}

      setLoading(false)
    }

    fetchStaff()
    const interval = setInterval(fetchStaff, 15000)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <section id="staff" className="py-28 px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          Loading staff...
        </div>
      </section>
    )
  }

  if (staff.length === 0) {
    return (
      <section id="staff" className="py-28 px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          No staff data available yet. Connect the plugin to see staff status.
        </div>
      </section>
    )
  }

  return (
    <section id="staff" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-14">
          Staff Team
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {staff.map(member => (
            <div
              key={member.name}
              className="glass rounded-3xl p-8 text-center hover:scale-105 transition"
            >
              <div className="relative inline-block mb-5">
                <img
                  src={`https://mc-heads.net/avatar/${member.name}`}
                  alt={member.name}
                  className="w-24 h-24 rounded-2xl"
                />
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-[#060816] ${
                  member.online ? 'bg-green-500' : 'bg-gray-500'
                }`} />
              </div>

              <h3 className="text-2xl font-semibold">
                {member.name}
              </h3>

              <p className="text-purple-400 mb-2">
                {member.rank}
              </p>

              <span className={`text-sm ${member.online ? 'text-green-400' : 'text-gray-500'}`}>
                {member.online ? 'Online' : 'Offline'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
