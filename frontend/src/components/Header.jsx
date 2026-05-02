export default function Header() {
  return (
    <header className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-6 sticky top-0 shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold">BRIGANTI</h1>
        <nav className="flex gap-6">
          <a href="#bio" className="hover:text-purple-300 transition">Acerca de</a>
          <a href="#contact" className="hover:text-purple-300 transition">Contacto</a>
          <a href="#social" className="hover:text-purple-300 transition">Seguinos</a>
        </nav>
      </div>
    </header>
  )
}
