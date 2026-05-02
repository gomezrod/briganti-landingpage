export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-xl font-bold mb-4">BRIGANTI</h4>
            {/* <p className="text-slate-400">Sesión en la quinta ya disponible en todas las plataformas!!!.</p> */}
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#bio" className="hover:text-purple-300 transition">Acerca de</a></li>
              <li><a href="#social" className="hover:text-purple-300 transition">Seguinos</a></li>
              <li><a href="#contact" className="hover:text-purple-300 transition">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Contacto</h4>
            <p className="text-slate-400">Email: contactobriganti@gmail.com</p>
            <p className="text-slate-400">Seguinos en las redes</p>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
          <p>&copy; 2026 BRIGANTI. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
