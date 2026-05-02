export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-purple-900 via-purple-800 to-slate-900 text-white py-20 px-4 text-center relative overflow-hidden">
      {/* Logo Background */}
      <div 
        className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/img/logo_briganti.png')",
          
          backgroundPosition: 'center'
        }}
      />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
          BRIGANTI
        </h2>
        <p className="text-xl md:text-2xl text-purple-300 mb-8">
          Aver
        </p>
        <p className="text-lg text-purple-200 mb-10 max-w-2xl mx-auto">
          Sesión en la quinta ya disponible en todas las plataformas!!!.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-bold transition transform hover:scale-105">
            Esuchanos
          </button>
          <button className="border-2 border-purple-400 text-purple-300 hover:bg-purple-400 hover:text-white px-8 py-3 rounded-lg font-bold transition">
            Contacto
          </button>
        </div>
      </div>
    </section>
  )
}
