'use client'

import { Crown, Star, Zap, Sparkles } from 'lucide-react'

const ranks = [
  {
    name: 'Supporter',
    price: '3.99',
    icon: Star,
    color: 'from-emerald-500 to-emerald-600',
    borderColor: 'hover:border-emerald-500',
    perks: [
      'Supporter Chat Color',
      'Exclusive /hat Command',
      '2x Home Slots',
      'Supporter Tab Prefix',
      'Monthly Cosmetics'
    ]
  },
  {
    name: 'Elite',
    price: '7.99',
    icon: Zap,
    color: 'from-purple-500 to-blue-500',
    borderColor: 'hover:border-purple-500',
    popular: true,
    perks: [
      'Everything in Supporter',
      '4x Home Slots',
      '/fly in Hub',
      'Exclusive Particles',
      'VIP Tab Prefix',
      'Priority Queue'
    ]
  },
  {
    name: 'Legend',
    price: '14.99',
    icon: Crown,
    color: 'from-amber-500 to-orange-500',
    borderColor: 'hover:border-amber-500',
    perks: [
      'Everything in Elite',
      'Unlimited Homes',
      '/hat + /helmet',
      'Exclusive Title & Nametag',
      'Legend Tab Prefix',
      'Cosmetics Shop Access',
      'Custom Join/Leave Message'
    ]
  }
]

export default function Store() {
  return (
    <section id="store" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-purple-300 mb-6">
            <Sparkles className="w-4 h-4" />
            No Pay-to-Win
          </div>
          <h2 className="text-5xl font-bold mb-4">
            Server Ranks
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Support the server and get exclusive cosmetics, QoL features, and rank perks.
            All perks are fair and give no gameplay advantage.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {ranks.map((rank) => {
            const Icon = rank.icon
            return (
              <div
                key={rank.name}
                className={`glass rounded-3xl p-8 relative hover:-translate-y-2 transition duration-300 ${rank.borderColor} ${
                  rank.popular ? 'ring-2 ring-purple-500/50' : ''
                }`}
              >
                {rank.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-purple-500 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${rank.color} flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-2">{rank.name}</h3>

                <div className="mb-6">
                  <span className="text-4xl font-black">${rank.price}</span>
                  <span className="text-gray-400 ml-2">/ one-time</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {rank.perks.map((perk, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                      {perk}
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-xl bg-gradient-to-r ${rank.color} font-semibold hover:opacity-90 transition`}>
                  Buy Now
                </button>
              </div>
            )
          })}
        </div>

        <p className="text-center text-gray-500 text-sm mt-10">
          All purchases are one-time. Ranks are non-refundable.
          For questions, contact us on Discord.
        </p>
      </div>
    </section>
  )
}
