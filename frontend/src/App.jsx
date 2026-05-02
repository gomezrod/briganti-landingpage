import Header from './components/Header'
import Hero from './components/Hero'
import Bio from './components/Bio'
import SocialLinks from './components/SocialLinks'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
      <Header />
      <Hero />
      <Bio />
      <SocialLinks />
      <ContactForm />
      <Footer />
    </div>
  )
}

export default App
