'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'How do I join the server?',
    a: 'Add the IP "play.nyxevents.xyz" in your Minecraft client (Java Edition). Supports Minecraft 1.20+. Join our Discord afterwards to get verified.'
  },
  {
    q: 'Is the server cracked?',
    a: 'No, NYX SMP is a premium server. You need a legitimate Minecraft account (Java Edition) to play.'
  },
  {
    q: 'Which versions are supported?',
    a: 'We currently support Minecraft Java Edition 1.20+. For the best experience, we recommend using the latest version.'
  },
  {
    q: 'What content does the server have?',
    a: 'NYX SMP features: Custom Economy with market system, PvP arenas with rankings, weekly events, guild system, land claims, custom enchants, and much more.'
  },
  {
    q: 'Is there a webshop / store?',
    a: 'Yes! Our store offers cosmetic ranks (Supporter, Elite, Legend) with perks like chat colors, exclusive particles, and more. No pay-to-win!'
  },
  {
    q: 'What about griefing / theft?',
    a: 'Griefing and theft are strictly prohibited. We have a land claim system to protect your builds. Rule breakers will be punished.'
  },
  {
    q: 'How can I become staff?',
    a: 'Applications open periodically in our Discord. Active, helpful, and experienced players have the best chances. Don\'t spam - we will reach out to you.'
  },
  {
    q: 'Are there events?',
    a: 'Yes! We host weekly events like building competitions, PvP tournaments, scavenger hunts, and seasonal events with exclusive rewards.'
  },
  {
    q: 'Can I play with friends?',
    a: 'Of course! You can create guilds, participate in events together, and chat in Discord voice channels. Server IP: play.nyxevents.xyz'
  },
  {
    q: 'My account is not being recognized / I can\'t join',
    a: 'Make sure you are playing Minecraft Java Edition with a premium account. If the problem persists, ask for help in our Discord support channel.'
  }
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-12">
          FAQ
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="glass rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full p-5 text-left flex items-center justify-between gap-4"
              >
                <span className="font-medium">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                    open === i ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-5 pb-5 text-gray-400 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
