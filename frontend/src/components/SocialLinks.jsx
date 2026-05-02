export default function SocialLinks() {
  const socials = [
    { name: 'Instagram', url: 'https://instagram.com/brigantibanda', image: '/img/instagram.svg' },
    { name: 'YouTube', url: 'https://youtube.com/brigantibanda', image: '/img/youtube.png' },
    { name: 'Spotify', url: 'https://spotify.com/brigantibanda', image: '/img/spotify.png' },
    { name: 'TikTok', url: 'https://tiktok.com/@brigantibanda', image: '/img/tiktok.png' }
  ]

  return (
    <section id="social" className="py-16 px-4 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-12">Nuestras Redes</h3>
        
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {socials.map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 p-6 bg-purple-600 hover:bg-purple-500 rounded-lg transition transform hover:scale-110"
            >
              <img 
                src={social.image} 
                alt={social.name}
                className="w-12 h-12 object-contain"
              />
              <span className="font-bold">{social.name}</span>
            </a>
          ))}
        </div>

        <div className="text-center">
          <p className="text-purple-300 text-lg">Sumate a nuestra comunidad y mantente actualizado con las últimas noticias y presentaciones</p>
        </div>
      </div>
    </section>
  )
}
