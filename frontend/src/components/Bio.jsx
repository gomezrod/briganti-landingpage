export default function Bio() {
  const members = [
    {
      name: 'Tano',
      role: 'Voz',
      image: 'https://rickandmortyapi.com/api/character/avatar/361.jpeg'
    },
    {
      name: 'Willy',
      role: 'Guitarra',
      image: 'https://rickandmortyapi.com/api/character/avatar/362.jpeg'
    },
    {
      name: 'Shalean',
      role: 'Bajo',
      image: 'https://rickandmortyapi.com/api/character/avatar/363.jpeg'
    },
    {
      name: 'Piter',
      role: 'Batería',
      image: 'https://rickandmortyapi.com/api/character/avatar/364.jpeg'
    }
  ]

  return (
    <section id="bio" className="py-16 px-4 bg-white dark:bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-12 text-slate-900 dark:text-white">
          Acerca de BRIGANTI
        </h3>
        
        <p className="text-lg text-slate-600 dark:text-slate-300 text-center mb-12 max-w-3xl mx-auto">
          BRIGANTI es un proyecto musical nacido en el oeste de la provincia de Buenos Aires. Se caracteriza
          por su sonido potente y groovero, fusionando el hard rock con el funk. Su trayectoria lleva más de 10 años, 
          durante los cuales han pasado distintos músicos hasta alcanzar la formación actual.
        </p>

        <h4 className="text-2xl font-bold mb-8 text-slate-900 dark:text-white">Integrates:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, idx) => (
            <div key={idx} className="text-center bg-slate-50 dark:bg-slate-700 p-6 rounded-lg hover:shadow-lg transition">
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h5 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{member.name}</h5>
              <p className="text-purple-600 dark:text-purple-400 font-semibold">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
