import staff from '../data/staff.json'

export default function Staff() {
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
              <img
                src={member.avatar}
                alt={member.name}
                className="w-24 h-24 mx-auto rounded-2xl mb-5"
              />

              <h3 className="text-2xl font-semibold">
                {member.name}
              </h3>

              <p className="text-purple-400">
                {member.rank}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}