import {
  Trophy,
  Coins,
  Sword,
  Users
} from 'lucide-react'

const features = [
  {
    title: 'Custom Economy',
    desc: 'Player-driven trading and progression.',
    icon: Coins
  },
  {
    title: 'PvP',
    desc: 'Competitive ranked battles and events.',
    icon: Sword
  },
  {
    title: 'Events',
    desc: 'Weekly immersive server events.',
    icon: Trophy
  },
  {
    title: 'Community',
    desc: 'Active staff and welcoming players.',
    icon: Users
  }
]

export default function Features() {
  return (
    <section id="features" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold mb-14 text-center">
          Features
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon

            return (
              <div
                key={i}
                className="glass rounded-3xl p-8 hover:-translate-y-2 transition duration-300 hover:border-purple-500"
              >
                <Icon className="w-12 h-12 text-purple-400 mb-6" />

                <h3 className="text-2xl font-semibold mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-400">
                  {feature.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}